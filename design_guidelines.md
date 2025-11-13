# Design Guidelines for Spark Web App

## Design Approach
**Reference-Based: Apple Ecosystem Aesthetic**
Drawing inspiration from Apple's design language with emphasis on premium feel, minimalism, and trust. The app combines marketing clarity with dashboard functionality, requiring both sleek presentation and data-rich interfaces.

## Core Design Elements

### Typography
- **Primary Font**: SF Pro Display (via system fonts) - `font-sans`
- **Headings**: 
  - H1: `text-5xl md:text-6xl font-bold tracking-tight`
  - H2: `text-3xl md:text-4xl font-semibold`
  - H3: `text-xl md:text-2xl font-semibold`
- **Body**: `text-base md:text-lg leading-relaxed`
- **UI Elements**: `text-sm font-medium`

### Layout System
**Spacing Primitives**: Tailwind units of 3, 4, 6, 8, 12, 16, 20
- Card padding: `p-6` or `p-8`
- Section spacing: `py-12 md:py-20`
- Component gaps: `gap-4` or `gap-6`
- Container: `max-w-7xl mx-auto px-4`

### Visual Treatment
**Apple-Inspired Styling**:
- Rounded corners: `rounded-2xl` for cards, `rounded-xl` for buttons
- Shadows: `shadow-lg` for cards, `shadow-xl` for elevated elements
- Glassmorphism cards: `bg-white/80 backdrop-blur-lg border border-white/20`
- Subtle gradients: Use sparingly on hero sections and CTAs
- Blur effects on overlays: `backdrop-blur-md`

## Component Library

### Navigation
- Sticky header with glassmorphism effect: `bg-white/90 backdrop-blur-md shadow-sm`
- Logo left, navigation center, user menu right
- Mobile: Slide-in menu with smooth transition

### Cards & Containers
- **Dashboard Cards**: White background, `rounded-2xl shadow-lg p-6`, subtle hover lift (`hover:shadow-xl transition-shadow`)
- **Stat Cards**: Icon + number + label, grid layout `grid-cols-1 md:grid-cols-3 gap-6`
- **Profile Card**: Avatar, badges display, username, key counter, coin balance

### Buttons
- **Primary CTA**: `bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold`
- **Secondary**: `bg-gray-100 hover:bg-gray-200 text-gray-900 px-6 py-3 rounded-xl font-semibold`
- **Buttons on images**: `bg-white/20 backdrop-blur-md text-white border border-white/30` (no hover state needed)

### Forms
- Input fields: `rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 px-4 py-3`
- Labels: `text-sm font-medium text-gray-700 mb-2`
- Validation states with subtle color indicators

### Data Display
- **Tables**: Clean rows with `border-b border-gray-100`, hover states `hover:bg-gray-50`
- **Badges**: `rounded-full px-3 py-1 text-xs font-semibold` with role-based colors
- **Progress bars**: Smooth filled indicators for key expiration, coin progress

### Admin Panel
- Sidebar navigation with icons and labels
- Data tables with search, filter, sort functionality
- Action buttons grouped in consistent positions
- Stats overview dashboard with cards

## Page-Specific Guidelines

### Landing Page
**Hero Section**: Full-viewport height with large hero image showing app interface or abstract tech visualization
- Centered headline + subheadline + dual CTA buttons
- Subtle gradient overlay on hero image for text readability
- CTAs with glassmorphism treatment when over image

**Features Section**: 3-column grid showcasing key features (Coins, Keys, Support) with icons, titles, descriptions

**How It Works**: Step-by-step visual timeline or numbered cards

**Social Proof**: Testimonial cards or stats counter (if applicable)

**Final CTA**: Prominent call-to-action with secondary benefits listed

### Dashboard
- Left sidebar navigation (desktop) or bottom nav (mobile)
- Main content area with welcome section + grid of stat cards
- Quick actions: "Watch Ads", "Visit Shop", "Create Ticket"
- Recent activity feed showing key usage, coin earnings

### Watch Ads Page
- Large video player container with `rounded-2xl overflow-hidden`
- Progress indicator below player
- Countdown timer with clear visual feedback
- Coin reward animation on completion
- Anti-skip messaging: "Watch the full ad to earn coins"

### Shop
- Grid of product cards (24h Key, Lifetime Key) with pricing in coins
- Each card: Icon, product name, coin cost, benefits list, purchase button
- Purchase confirmation modal with glassmorphism
- Transaction history section below

### Support System
- Ticket creation form with category dropdown, priority selector, message textarea
- Ticket list with status badges (Open, In Progress, Resolved)
- Ticket detail view with conversation thread
- Staff tools: Claim, Respond, Resolve buttons

## Images
**Hero Image**: Place a large, full-width hero image on the landing page showing a sleek interface mockup or abstract geometric patterns suggesting connectivity/technology. Apply subtle dark gradient overlay (`bg-gradient-to-b from-transparent to-black/40`) for text contrast.

**Feature Icons**: Use heroicons for consistency throughout dashboard and features

**Profile Avatars**: Circular with subtle border, default placeholder for users without custom images

## Accessibility
- Consistent focus states: `focus:ring-2 focus:ring-blue-500 focus:outline-none`
- Proper heading hierarchy throughout
- ARIA labels on interactive elements
- Sufficient color contrast (AA standard minimum)

## Animations
**Minimal & Purposeful**:
- Page transitions: Subtle fade-in `animate-fadeIn`
- Card hovers: Gentle lift `transition-all duration-200`
- Button clicks: Slight scale `active:scale-95`
- Coin reward: Celebration animation (confetti or coin flip) on ad completion
- NO continuous animations or distracting scroll effects

## Key Principles
1. **Premium & Trustworthy**: Every element should feel polished and secure
2. **Clarity Over Decoration**: Information hierarchy is paramount
3. **Consistency**: Maintain Apple-like coherence across all pages
4. **Responsive Excellence**: Mobile experience equals desktop quality
5. **Performance**: Lightweight animations, optimized images, fast load times