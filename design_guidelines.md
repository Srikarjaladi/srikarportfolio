# Design Guidelines: Creative Interactive Resume

## Design Approach: **Experimental Portfolio with Storytelling Focus**

Drawing inspiration from award-winning creative portfolios (Bruno Simon, Stripe's product pages, Apple's event pages) with emphasis on narrative flow and interactive elements. This isn't a traditional resume—it's a digital experience that tells Srikar's entrepreneurial journey.

## Core Design Philosophy
**"From Engineer to Entrepreneur" Narrative Journey**
- Progressive revelation: Each scroll unveils a new chapter
- Data-driven storytelling: Charts, metrics, and visuals prove impact
- Interactive elements showcase technical prowess
- Bold typography communicates confidence and innovation

## Color Palette

**Primary Brand Colors:**
- Deep Navy: 220 30% 15% (primary background, conveys professionalism with tech edge)
- Electric Cyan: 190 95% 55% (accent, represents innovation and AI focus)
- Warm White: 45 15% 97% (light mode background)

**Accent & Supporting:**
- Success Green: 150 70% 45% (metrics, achievements)
- Gradient Overlay: Linear from 220 30% 15% to 250 40% 25% (hero sections)
- Code Purple: 270 60% 65% (code snippets, tech elements)
- Chart Orange: 25 90% 60% (data visualizations, sparingly)

**Dark Mode Implementation:**
- All sections maintain dark theme consistency
- Input fields: 220 25% 20% backgrounds with 190 20% 80% text
- Cards: 220 20% 18% with subtle 190 80% 55% borders

## Typography

**Font Families:**
- Display: 'Space Grotesk' (Google Fonts) - Bold, modern, tech-forward for headlines
- Body: 'Inter' (Google Fonts) - Clean, highly readable for content
- Code/Data: 'JetBrains Mono' (Google Fonts) - For metrics, stats, technical details

**Type Scale:**
- Hero: text-6xl to text-8xl font-bold (96-128px)
- Section Headers: text-4xl to text-5xl font-bold (48-60px)
- Subsections: text-2xl to text-3xl font-semibold (24-36px)
- Body: text-base to text-lg (16-18px)
- Captions/Metadata: text-sm (14px)

## Layout System

**Spacing Primitives:** Use tailwind units of **4, 8, 12, 16, 24** (p-4, gap-8, my-12, py-16, space-y-24)

**Grid Structure:**
- Container: max-w-7xl mx-auto for main content
- Hero: Full viewport (min-h-screen) with centered content
- Content Sections: max-w-6xl for readability
- Project Cards: Grid with lg:grid-cols-3 md:grid-cols-2 grid-cols-1
- Timeline: Vertical line with alternating left/right content blocks

## Component Library

**Navigation:**
- Sticky header with backdrop-blur-xl effect
- Logo (Treviant LLC) left, navigation center, CTA button right
- Smooth scroll anchors with progress indicator sidebar
- Mobile: Slide-in drawer with full-height menu

**Hero Section (Immersive Entry):**
- Split screen: Left - Animated 3D code visualization or particle system, Right - Content
- Headline with gradient text effect (cyan to purple)
- Rotating subheadlines showing different roles: "Engineer → Entrepreneur → Innovator"
- Floating app icons (StorySphere, Finquora, etc.) with subtle animations
- Dual CTAs: "Explore Journey" (primary) + "Download Resume" (outline with blur)

**Journey Timeline (Interactive):**
- Vertical line with year markers (2017-2025)
- Cards expand on hover/click revealing detailed milestones
- Animated SVG icons for each phase (code, briefcase, rocket, globe)
- Progress bar fills as user scrolls through timeline
- Parallax effect: Timeline moves slower than content

**Project Showcase Cards:**
- Bento grid layout (Pinterest-style masonry for visual interest)
- Each card: App icon, name, tech stack pills, key metrics in corners
- Hover: Lift effect (translate-y-2) with expanded description
- Click: Modal with detailed case study, screenshots, live demo link
- Animated metric counters (100+ users, 4.7★ ratings)

**Skills Visualization:**
- Hexagonal grid or radar chart showing proficiency levels
- Categories: Engineering, Cloud, Quant, AI/ML, Product
- Interactive: Click category to filter relevant projects
- Animated skill bars or circular progress indicators

**Achievement Badges:**
- Trophy-style cards with ranking numbers prominently displayed
- "91st/75,000" shown as visual fraction or progress ring
- Floating badge animations on scroll into view
- Gradient borders for emphasis

**Experience Timeline Cards:**
- Company logo + role + duration in header
- Expandable accordion for detailed accomplishments
- Tech stack pills at bottom
- Metric highlights: "40% faster processing" in standout typography

**Interactive Charts (OptionEdge Showcase):**
- Embedded mini chart showing sample backtest results
- Candlestick visualization with RSI/MACD overlays
- Toggle between different strategies
- Tooltip on hover showing Sharpe ratio, win/loss %

**Contact Section:**
- Two-column: Form left, info + social links right
- Animated form validation with smooth transitions
- "Let's Build Together" CTA
- Background: Subtle animated gradient mesh

**Footer:**
- Three-column: Quick links, Newsletter signup, Social + Trust badges
- Dark theme with subtle grid pattern background
- "Built with" tech stack showcase
- Easter egg hint: "Try the Konami code" in fine print

## Animations & Interactions

**Scroll-Driven Animations:**
- Fade-in + translate-y on section entry (Intersection Observer)
- Parallax backgrounds at 0.5x speed
- Number counters animate when visible (achievements, metrics)
- Skill bars fill on scroll

**Micro-interactions:**
- Button hover: Scale + glow effect
- Card hover: Shadow expansion + slight rotation
- Project icons: Bounce on hover
- Timeline dots: Pulse animation
- CTA buttons: Ripple effect on click

**Page Transitions:**
- Smooth scroll behavior enabled globally
- Section anchors with easing function
- Modal entries: Scale from 0.95 with fade

## Images

**Hero Section Image:**
- Large background: Abstract tech visualization (circuit patterns, code matrix, or 3D geometric shapes)
- Placement: Full-width behind hero content with gradient overlay (220 30% 15% at 60% opacity)
- Style: High-contrast, futuristic, hints at AI/data themes

**Project Thumbnails:**
- App screenshots for iOS projects (iPhone mockups)
- Dashboard screenshots for web apps
- Placement: Within project cards, 16:9 aspect ratio

**About Section:**
- Professional headshot with creative frame/treatment
- Placement: Floating right of bio text on desktop, above on mobile

**Journey Timeline:**
- Icon illustrations for each milestone year
- Style: Line art, single-color (cyan), 64x64px

**Behind the Scenes Gallery:**
- Sketch wireframes, code snippets, app evolution
- Lightbox gallery at page bottom
- Masonry grid layout

## Special Features

**Dark/Light Mode Toggle:**
- Floating sun/moon icon in top right
- Smooth transition: all elements transition colors over 300ms
- Persist preference in localStorage

**Resume Download:**
- Animated download button that morphs to checkmark on click
- PDF generation with same visual style
- One-pager variant option

**Easter Egg (Konami Code):**
- Reveals "Secret Project" modal or animated confetti
- Hidden project preview or fun fact about Srikar

**App Store Integration:**
- Embed live App Store badges with ratings
- Link directly to StorySphere, Finquora apps

This design creates an unforgettable first impression while maintaining professionalism—proving Srikar's technical excellence through both content and execution.