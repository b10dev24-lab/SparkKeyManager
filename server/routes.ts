import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  hashPassword, 
  verifyPassword, 
  generateToken, 
  authenticateToken, 
  requireRole, 
  generateHWID,
  type AuthRequest 
} from "./auth";
import { insertUserSchema, insertTicketSchema } from "@shared/schema";
import { nanoid } from "nanoid";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // ============ AUTHENTICATION ROUTES ============
  
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { username, password } = insertUserSchema.parse(req.body);
      
      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({ error: "Username already exists" });
      }

      const hashedPassword = await hashPassword(password);
      const hwid = generateHWID(req);
      
      const user = await storage.createUser({
        username,
        password: hashedPassword,
        hwid,
      });

      const token = generateToken(user.id, user.username, user.role);
      
      res.json({
        user: {
          id: user.id,
          username: user.username,
          role: user.role,
          coins: user.coins,
          badges: user.badges,
          hwid: user.hwid,
        },
        token,
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const isValid = await verifyPassword(password, user.password);
      if (!isValid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const hwid = generateHWID(req);
      if (user.hwid && user.hwid !== hwid) {
        return res.status(403).json({ error: "Hardware ID mismatch. Please contact support." });
      }

      if (!user.hwid) {
        await storage.updateUser(user.id, { hwid });
      }

      const token = generateToken(user.id, user.username, user.role);
      
      res.json({
        user: {
          id: user.id,
          username: user.username,
          role: user.role,
          coins: user.coins,
          badges: user.badges,
          hwid: user.hwid || hwid,
        },
        token,
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/auth/me", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const user = await storage.getUser(req.user!.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      res.json({
        id: user.id,
        username: user.username,
        role: user.role,
        coins: user.coins,
        badges: user.badges,
        hwid: user.hwid,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============ USER ROUTES ============
  
  app.get("/api/user/stats", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.id;
      
      const keys = await storage.getKeysByUserId(userId);
      const adViews = await storage.getAdViewsByUserId(userId);
      
      const activeKeys = keys.filter(k => {
        if (!k.isActive) return false;
        if (k.type === "lifetime") return true;
        if (k.expiresAt && new Date(k.expiresAt) > new Date()) return true;
        return false;
      });

      const completedAds = adViews.filter(av => av.completed);
      const coinsEarned = completedAds.reduce((sum, av) => sum + av.coinsEarned, 0);

      res.json({
        totalKeys: keys.length,
        activeKeys: activeKeys.length,
        adsWatched: completedAds.length,
        coinsEarned,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============ AD WATCHING ROUTES ============
  
  app.post("/api/ads/complete", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.id;
      
      const adView = await storage.createAdView({
        userId,
        completed: true,
        coinsEarned: 1,
      });

      const updatedUser = await storage.updateUserCoins(userId, 1);

      await storage.createTransaction({
        userId,
        type: "ad_reward",
        amount: 1,
        description: "Watched advertisement",
      });

      res.json({
        adView,
        newBalance: updatedUser?.coins || 0,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============ SHOP & KEY ROUTES ============
  
  app.get("/api/shop/items", authenticateToken, async (req: AuthRequest, res) => {
    res.json([
      {
        id: "key-24h",
        name: "24-Hour Key",
        description: "Full access to Spark apps for 24 hours",
        price: 50,
        type: "24h",
      },
      {
        id: "key-lifetime",
        name: "Lifetime Key",
        description: "Permanent access to all Spark applications",
        price: 200,
        type: "lifetime",
      },
    ]);
  });

  app.post("/api/shop/purchase", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.id;
      const { itemId } = req.body;

      const items: Record<string, { price: number; type: string }> = {
        "key-24h": { price: 50, type: "24h" },
        "key-lifetime": { price: 200, type: "lifetime" },
      };

      const item = items[itemId];
      if (!item) {
        return res.status(400).json({ error: "Invalid item" });
      }

      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      if (user.coins < item.price) {
        return res.status(400).json({ error: "Insufficient coins" });
      }

      const updatedUser = await storage.updateUserCoins(userId, -item.price);
      if (!updatedUser || updatedUser.coins < 0) {
        return res.status(400).json({ error: "Insufficient coins" });
      }

      const keyString = `SPARK-${item.type === "lifetime" ? "LT" : "24H"}-${nanoid(10).toUpperCase()}`;
      const expiresAt = item.type === "24h" 
        ? new Date(Date.now() + 24 * 60 * 60 * 1000) 
        : null;

      const key = await storage.createKey({
        key: keyString,
        userId,
        type: item.type,
        isActive: true,
        expiresAt,
        hwid: user.hwid,
      });

      await storage.createTransaction({
        userId,
        type: "key_purchase",
        amount: -item.price,
        description: `Purchased ${item.type} key`,
      });

      res.json({
        key,
        newBalance: user.coins - item.price,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/keys", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.id;
      const keys = await storage.getKeysByUserId(userId);
      
      const now = new Date();
      const keysWithStatus = await Promise.all(keys.map(async (k) => {
        let isActive = k.isActive;
        if (k.type === "24h" && k.expiresAt && new Date(k.expiresAt) < now) {
          if (k.isActive) {
            await storage.updateKey(k.id, { isActive: false });
          }
          isActive = false;
        }
        return { ...k, isActive };
      }));

      res.json(keysWithStatus);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/keys/validate", async (req, res) => {
    try {
      const { key, hwid } = req.body;
      
      const keyRecord = await storage.getKeyByKey(key);
      if (!keyRecord) {
        return res.status(404).json({ error: "Key not found", valid: false });
      }

      if (keyRecord.type === "24h" && keyRecord.expiresAt && new Date(keyRecord.expiresAt) < new Date()) {
        await storage.updateKey(keyRecord.id, { isActive: false });
        return res.status(403).json({ error: "Key has expired", valid: false });
      }

      if (!keyRecord.isActive) {
        return res.status(403).json({ error: "Key is not active", valid: false });
      }

      if (keyRecord.hwid && keyRecord.hwid !== hwid) {
        return res.status(403).json({ error: "Hardware ID mismatch. Contact support to reassign.", valid: false });
      }

      if (!keyRecord.hwid) {
        await storage.updateKey(keyRecord.id, { hwid });
      }

      res.json({
        valid: true,
        type: keyRecord.type,
        expiresAt: keyRecord.expiresAt,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============ SUPPORT TICKET ROUTES ============
  
  app.post("/api/tickets", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.id;
      const ticketData = insertTicketSchema.parse({ ...req.body, userId });
      
      const ticket = await storage.createTicket(ticketData);
      res.json(ticket);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/tickets", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const userId = req.user!.id;
      const tickets = await storage.getTicketsByUserId(userId);
      res.json(tickets);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/tickets/:id", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const { id } = req.params;
      const userId = req.user!.id;
      const { status } = req.body;

      const ticket = await storage.updateTicket(id, { status });
      if (!ticket) {
        return res.status(404).json({ error: "Ticket not found" });
      }

      res.json(ticket);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============ ADMIN ROUTES ============
  
  app.get("/api/admin/users", authenticateToken, requireRole("admin", "support") as any, async (req: AuthRequest, res) => {
    try {
      const users = await storage.getAllUsers();
      const usersWithoutPasswords = users.map(({ password, ...user }) => user);
      res.json(usersWithoutPasswords);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/keys", authenticateToken, requireRole("admin", "support") as any, async (req: AuthRequest, res) => {
    try {
      const keys = await storage.getAllKeys();
      res.json(keys);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/tickets", authenticateToken, requireRole("admin", "support") as any, async (req: AuthRequest, res) => {
    try {
      const tickets = await storage.getAllTickets();
      res.json(tickets);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/admin/users/:id", authenticateToken, requireRole("admin") as any, async (req: AuthRequest, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      if (updates.password) {
        updates.password = await hashPassword(updates.password);
      }

      const user = await storage.updateUser(id, updates);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
