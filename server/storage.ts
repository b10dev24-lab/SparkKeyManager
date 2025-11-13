import { drizzle } from "drizzle-orm/neon-serverless";
import { neonConfig, Pool } from "@neondatabase/serverless";
import ws from "ws";
import { eq, and, desc } from "drizzle-orm";
import * as schema from "@shared/schema";
import type { 
  User, InsertUser,
  Key, InsertKey,
  Ticket, InsertTicket,
  AdView, InsertAdView,
  Transaction, InsertTransaction
} from "@shared/schema";

neonConfig.webSocketConstructor = ws;

const pool = new Pool({ connectionString: process.env.DATABASE_URL! });
export const db = drizzle(pool, { schema });

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  updateUserCoins(userId: string, amount: number): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  
  // Key operations
  createKey(key: InsertKey): Promise<Key>;
  getKeysByUserId(userId: string): Promise<Key[]>;
  getKeyByKey(key: string): Promise<Key | undefined>;
  getAllKeys(): Promise<Key[]>;
  updateKey(id: string, updates: Partial<Key>): Promise<Key | undefined>;
  
  // Ticket operations
  createTicket(ticket: InsertTicket): Promise<Ticket>;
  getTicketsByUserId(userId: string): Promise<Ticket[]>;
  getAllTickets(): Promise<Ticket[]>;
  updateTicket(id: string, updates: Partial<Ticket>): Promise<Ticket | undefined>;
  
  // Ad view operations
  createAdView(adView: InsertAdView): Promise<AdView>;
  getAdViewsByUserId(userId: string): Promise<AdView[]>;
  
  // Transaction operations
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  getTransactionsByUserId(userId: string): Promise<Transaction[]>;
}

export class DbStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const users = await db.select().from(schema.users).where(eq(schema.users.id, id));
    return users[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const users = await db.select().from(schema.users).where(eq(schema.users.username, username));
    return users[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const users = await db.insert(schema.users).values(insertUser).returning();
    return users[0];
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const users = await db.update(schema.users).set(updates).where(eq(schema.users.id, id)).returning();
    return users[0];
  }

  async updateUserCoins(userId: string, amount: number): Promise<User | undefined> {
    const user = await this.getUser(userId);
    if (!user) return undefined;
    
    const newCoins = user.coins + amount;
    return this.updateUser(userId, { coins: newCoins });
  }

  async getAllUsers(): Promise<User[]> {
    return db.select().from(schema.users);
  }

  // Key operations
  async createKey(insertKey: InsertKey): Promise<Key> {
    const keys = await db.insert(schema.keys).values(insertKey).returning();
    return keys[0];
  }

  async getKeysByUserId(userId: string): Promise<Key[]> {
    return db.select().from(schema.keys)
      .where(eq(schema.keys.userId, userId))
      .orderBy(desc(schema.keys.activatedAt));
  }

  async getKeyByKey(key: string): Promise<Key | undefined> {
    const keys = await db.select().from(schema.keys).where(eq(schema.keys.key, key));
    return keys[0];
  }

  async getAllKeys(): Promise<Key[]> {
    return db.select().from(schema.keys).orderBy(desc(schema.keys.activatedAt));
  }

  async updateKey(id: string, updates: Partial<Key>): Promise<Key | undefined> {
    const keys = await db.update(schema.keys).set(updates).where(eq(schema.keys.id, id)).returning();
    return keys[0];
  }

  // Ticket operations
  async createTicket(insertTicket: InsertTicket): Promise<Ticket> {
    const tickets = await db.insert(schema.tickets).values(insertTicket).returning();
    return tickets[0];
  }

  async getTicketsByUserId(userId: string): Promise<Ticket[]> {
    return db.select().from(schema.tickets)
      .where(eq(schema.tickets.userId, userId))
      .orderBy(desc(schema.tickets.createdAt));
  }

  async getAllTickets(): Promise<Ticket[]> {
    return db.select().from(schema.tickets).orderBy(desc(schema.tickets.createdAt));
  }

  async updateTicket(id: string, updates: Partial<Ticket>): Promise<Ticket | undefined> {
    const updatedData = { ...updates, updatedAt: new Date() };
    const tickets = await db.update(schema.tickets).set(updatedData).where(eq(schema.tickets.id, id)).returning();
    return tickets[0];
  }

  // Ad view operations
  async createAdView(insertAdView: InsertAdView): Promise<AdView> {
    const adViews = await db.insert(schema.adViews).values(insertAdView).returning();
    return adViews[0];
  }

  async getAdViewsByUserId(userId: string): Promise<AdView[]> {
    return db.select().from(schema.adViews)
      .where(eq(schema.adViews.userId, userId))
      .orderBy(desc(schema.adViews.createdAt));
  }

  // Transaction operations
  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const transactions = await db.insert(schema.transactions).values(insertTransaction).returning();
    return transactions[0];
  }

  async getTransactionsByUserId(userId: string): Promise<Transaction[]> {
    return db.select().from(schema.transactions)
      .where(eq(schema.transactions.userId, userId))
      .orderBy(desc(schema.transactions.createdAt));
  }
}

export const storage = new DbStorage();
