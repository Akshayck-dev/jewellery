# Aurum Atelier - Design System & Developer Handoff

## Overview
Ultra-premium jewelry ecommerce landing page with dark luxury theme, featuring smooth animations, glass-morphism design, and responsive layouts for desktop (1440px) and mobile (375px).

---

## Color Palette

### Primary Colors
- **Background**: `#0F0E0D` - Deep charcoal black
- **Gold Accent**: `#C9A76A` - Warm metallic gold
- **Sand**: `#BFB8AE` - Muted warm sand
- **White**: `#FFFFFF` - Pure white

### Functional Colors
- **Glass Card**: `rgba(255, 255, 255, 0.03)` - Translucent white with 3% opacity
- **Border**: `rgba(255, 255, 255, 0.1)` - Subtle white borders

### Accessibility
- All text colors meet WCAG AA contrast requirements
- Focus states use 2px gold outline (`#C9A76A`)

---

## Typography

### Font Families
- **Display/Headlines**: Playfair Display (serif)
  - Weights: 400, 500, 600, 700, 800
  - Letter-spacing: +0.6px
  
- **Body Text**: Inter (sans-serif)
  - Weights: 300, 400, 500, 600
  - Letter-spacing: +0.2px

### Type Scale

#### Desktop
- **Hero Heading (H1)**: 56px / 3.5rem, line-height 1.1, weight 700
- **Section Heading (H2)**: 40px / 2.5rem, line-height 1.2, weight 600
- **Body Large**: 18px / 1.125rem, line-height 1.6
- **Body Base**: 16px / 1rem, line-height 1.6

#### Mobile
- **Hero Heading (H1)**: 32px / 2rem
- **Section Heading (H2)**: 28px / 1.75rem

---

## Spacing System

Based on Tailwind's default spacing scale:
- **Container padding**: 24px (mobile) / 48px (desktop)
- **Section spacing**: 96px vertical padding
- **Card padding**: 24px
- **Grid gaps**: 32px

---

## Components

### 1. Buttons

#### Primary Button
- **Background**: Gold (`#C9A76A`)
- **Text**: Background color (`#0F0E0D`)
- **Height**: 56px (3.5rem)
- **Padding**: 32px horizontal
- **Hover**: 90% opacity + gold glow shadow
- **Focus**: 2px gold ring with offset

#### Ghost Button
- **Border**: 2px solid gold
- **Text**: Gold
- **Background**: Transparent
- **Hover**: 10% gold background

#### States
- **Hover**: Scale 1.02, 360ms transition
- **Active/Tap**: Scale 0.98
- **Focus**: Gold outline ring

### 2. Product Cards

#### Dimensions
- **Desktop**: 300×380px
- **Mobile**: Full width, aspect ratio 3:4

#### Structure
- Glass-morphism background
- 24px padding
- Rounded corners (12px)
- Product image with 3:4 aspect ratio
- Wishlist icon (top-right)

#### Hover Effects
- **Lift**: -8px translateY
- **Border**: Gold outline glow
- **Image**: Scale 1.03
- **Duration**: 360ms
- **Easing**: cubic-bezier(0.2, 0.9, 0.2, 1)

#### Content
- Product name (Playfair Display, 20px)
- Material (Inter, 14px, sand color)
- Price (Inter, 18px, white, medium weight)

### 3. Quick-View Modal

#### Dimensions
- **Width**: 920px max-width
- **Padding**: 32px

#### Layout
- 2-column grid (desktop)
- Left: Product image (square aspect ratio)
- Right: Product details + actions

#### Backdrop
- Background: `rgba(15, 14, 13, 0.8)`
- Backdrop blur: 48px

#### Animations
- **Entry**: Fade + scale up from 0.9
- **Exit**: Fade + scale down
- **Duration**: 300ms

### 4. Glass Cards

#### Base Styles
- **Background**: `rgba(255, 255, 255, 0.03)`
- **Backdrop filter**: blur(10px)
- **Border**: 1px solid `rgba(255, 255, 255, 0.1)`
- **Border radius**: 12px

---

## Animations & Micro-interactions

### Timing Function
- **Primary**: `cubic-bezier(0.2, 0.9, 0.2, 1)` - "luxury" easing
- **Duration**: 360ms for most interactions

### Shimmer Effect
- Diagonal gold gradient sweep
- Animation: 3s infinite loop
- Used on hero product image

### Parallax Scroll
- Hero image: 10% vertical translation on scroll
- Smooth fade-out on scroll

### Hover Animations
- Cards: -8px lift + shadow
- Buttons: 1.02 scale
- Images: 1.03-1.05 scale

---

## Layout Grid

### Desktop (1440px)
- **Product Grid**: 4 columns
- **Gap**: 32px
- **Container**: Max-width with horizontal padding

### Tablet (768px - 1439px)
- **Product Grid**: 2 columns

### Mobile (375px - 767px)
- **Product Grid**: 1 column
- **Stack layouts**: All sections stack vertically

---

## Sections Breakdown

### 1. Hero Section
- **Layout**: 2-column (text left, image right)
- **Height**: 100vh minimum
- **Content**:
  - H1: "Heirlooms, Reimagined."
  - Subtext with body-large
  - 2 CTAs (primary + ghost)
  - Hero product image with shimmer effect
- **Animation**: Fade-in + parallax on scroll

### 2. Signature Collection
- **Grid**: 4 columns (desktop) → 2 (tablet) → 1 (mobile)
- **Cards**: 8 products with hover effects
- **Spacing**: 96px vertical padding

### 3. Why Aurum
- **Layout**: 2-column (video left, values right)
- **Video**: 6-8s silent loop, 4:5 aspect ratio
- **Values**: 3 glass cards with icons
- **Content**: Craftsmanship, ethical sourcing, lifetime care

### 4. Testimonials
- **Grid**: 3 columns (desktop) → 1 (mobile)
- **Cards**: Glass-morphism with quotes
- **Press**: Monochrome brand logos below

### 5. Footer
- **Newsletter**: Email-only signup
- **Layout**: Centered, max-width 512px
- **Links**: Privacy, Terms, Contact, Careers
- **Copyright**: Year + brand name

---

## Assets

### Product Images
All images sourced from Unsplash/Pixabay with proper attribution:
- Ring: Expose Studio on Unsplash
- Necklace: Alex Azabache on Unsplash
- Earrings: dirtdiver38 on Pixabay
- Bracelet: Belmin Aljovic on Unsplash

### Icons
Using Lucide React icon library:
- Heart (wishlist)
- X (close)
- ShoppingBag (cart)
- Search (future use)

---

## Responsive Breakpoints

```css
/* Mobile First */
Default: 375px - 767px

/* Tablet */
@media (min-width: 768px)

/* Desktop */
@media (min-width: 1024px)

/* Large Desktop */
@media (min-width: 1440px)
```

---

## Performance Optimizations

1. **Lazy Loading**: Images load on viewport entry
2. **Framer Motion**: Optimized animations with GPU acceleration
3. **Font Loading**: Subset fonts loaded via @fontsource
4. **Code Splitting**: Component-based architecture

---

## Accessibility Features

- **Keyboard Navigation**: All interactive elements focusable
- **Focus Indicators**: 2px gold outline on all focusable elements
- **Alt Text**: Descriptive alt text for all images with photographer attribution
- **ARIA Labels**: Proper labels for icon buttons
- **Color Contrast**: WCAG AA compliant
- **Screen Reader**: Semantic HTML structure

---

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: @fontsource (Playfair Display + Inter)

---

## File Structure

```
src/
├── components/
│   ├── Button.tsx
│   ├── Hero.tsx
│   ├── ProductCard.tsx
│   ├── ProductGrid.tsx
│   ├── QuickViewModal.tsx
│   ├── WhyAurum.tsx
│   ├── Testimonials.tsx
│   └── Footer.tsx
├── data/
│   ├── products.ts
│   └── testimonials.ts
├── types/
│   └── product.ts
├── App.tsx
├── main.tsx
└── index.css
```

---

## Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## Future Enhancements

1. Shopping cart functionality
2. User authentication
3. Product filtering/sorting
4. Wishlist persistence
5. Payment integration
6. 3D product viewer
7. AR try-on feature
8. Multi-language support