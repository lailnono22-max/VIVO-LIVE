# VIVO LIVE - Design Guidelines

## Design Approach
**Reference-Based**: TikTok Live + Arabic streaming platforms (Bigo Live, YallaLive)
- Mobile-first vertical video experience
- Real-time interaction focus
- Arabic RTL interface with cultural considerations
- Dark, immersive viewing environment

## Core Design Principles
1. **Immersive Content**: Full-screen video experiences with minimal UI obstruction
2. **Social Priority**: Chat and interactions are as important as video content
3. **Cultural Authenticity**: Arabic typography, RTL flow, culturally appropriate icons/language
4. **Entertainment Energy**: Vibrant accents, dynamic animations, playful elements

---

## Typography
- **Font Family**: Cairo (Google Fonts) - optimized for Arabic readability
- **Hierarchy**:
  - Titles/Headers: `text-2xl` to `text-4xl`, `font-bold`
  - Body Text: `text-sm` to `text-base`, `font-semibold`
  - Metadata: `text-xs`, `font-normal`, `text-gray-300`
- **RTL Support**: All text right-aligned by default (`dir="rtl"`)

## Layout System
- **Container**: `max-w-sm mx-auto` (mobile-optimized, ~448px)
- **Spacing Scale**: Tailwind units of `1, 2, 3, 4, 6, 8` (e.g., `p-3`, `mb-4`, `space-y-2`)
- **Grid**: `grid-cols-2` for stream thumbnails with `gap-2`
- **Aspect Ratios**: `aspect-[9/16]` for vertical video cards

---

## Component Library

### Navigation
- **Bottom Nav Bar**: 5 icons, `h-16`, fixed bottom, with active state highlighting
- **Top Header**: Sticky with backdrop blur (`bg-gray-900/80 backdrop-blur-sm`), search + notifications icons

### Stream Cards
- **Structure**: Thumbnail + gradient overlay + LIVE badge + streamer info
- **Gradient**: `bg-gradient-to-t from-black/80 to-transparent`
- **LIVE Badge**: `bg-red-600`, `text-xs font-bold`, `px-2 py-1 rounded-md`
- **Hover Effect**: `group-hover:scale-105 transition-transform duration-300`
- **Avatar**: Circular with purple border (`border-2 border-purple-500`)

### Chat Interface
- **Message Bubbles**: Username in color + message text, compact vertical stacking
- **Input Bar**: Bottom-fixed with send button, emoji picker icon
- **Special Messages**: Gift animations, system notifications in distinct styles

### VS Battle Mode
- **Split Screen**: `grid-cols-2` with centered VS badge
- **VS Badge**: Gradient circular badge (`from-cyan-400 to-purple-500`), rotated `-rotate-12`, `w-20 h-20`
- **Score Bar**: Horizontal bar split by competing colors, `h-6 rounded-full`

### Buttons
- **Primary**: `bg-purple-600 hover:bg-purple-700`, full-width on forms
- **Social Login**: Semi-transparent with platform colors, icon + text
- **Tab Switches**: Pill-shaped toggles (`rounded-full`) with active highlight

### Overlays & Modals
- **Login Screen**: Centered form over particle.js animation background
- **Gift Drawer**: Bottom sheet with grid of gift icons
- **Profile Stats**: Cards with icon + number + label layout

---

## Visual Treatment

### Background Layers
- Primary: `bg-gray-900` (darkest)
- Secondary: `bg-gray-800` (cards, inputs)
- Overlays: `bg-black/30` to `bg-black/80` (video overlays)
- Accents: Purple gradient highlights

### Borders & Shadows
- **Borders**: `border-gray-700` or `border-gray-800`, 1-2px
- **Shadows**: `shadow-lg` on cards, `shadow-md` on buttons
- **Glows**: Purple/cyan glows on interactive elements during battles

### Particle Effects
- **Login Screen**: Particle.js background with floating particles
- **Gift Animations**: CSS animations for flying gift icons

---

## Interactions

### Transitions
- **Standard**: `transition-colors`, `transition-transform`, `duration-300`
- **Scale on Hover**: Cards scale to `105%` on hover
- **Page Transitions**: Instant show/hide, no slide animations (performance priority)

### Real-time Elements
- **Live Indicator**: Pulsing red dot animation
- **Chat Messages**: Appear from bottom with slide-up
- **Score Updates**: Number counters animate on change
- **Viewer Count**: Updates without page refresh

---

## Images Strategy

### Thumbnails
- **Stream Previews**: 9:16 aspect ratio, represent live content
- **Avatars**: Circular, 32-48px diameter depending on context
- **Gift Icons**: Colorful, illustrative style (coins, hearts, crowns)

### Placeholders
- Use solid colors with gradients during development
- Production: Real video thumbnails, user photos

### Hero/Featured Content
- **No traditional hero section** - immediate grid of live streams
- **Focus**: Content-first approach, streams are the hero

---

## Special Features

### Live Battle View
- Side-by-side video feeds with central VS emblem
- Dynamic score bar reflecting real-time points
- Dual color scheme (cyan vs purple) for competing sides
- Celebratory animations on score milestones

### Gift System
- Bottom drawer with gift grid (3-4 columns)
- Price tags beneath each gift
- Tap-to-send with flying animation overlay on video
- Recipient notification in chat

### User Profiles
- Cover image area (optional)
- Circular avatar with level badge
- Follower/Following stats prominently displayed
- Achievement badges/medals
- Recent stream highlights grid

---

## Accessibility & Performance
- Maintain RTL consistency across all components
- Ensure touch targets minimum 44x44px
- Optimize video loading for mobile bandwidth
- Lazy load stream thumbnails in grid
- WebSocket reconnection handling for chat stability