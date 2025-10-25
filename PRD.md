## PRD: Rough Border Design System Landing Page

### Project Overview
Create a single-page Next.js application that recreates the distinctive rough-border card design system with pastel colors and organic, hand-drawn aesthetic.

### Core Objective
Build a minimalist landing page showcasing the template's signature design elements: rough-bordered cards, asymmetric grids, and pastel color palette.

### Recommended Method: **CSS + SVG Filter Hybrid**
Start with this approach because it's:
- Performance-friendly
- Easily adjustable
- Doesn't require external libraries
- Provides authentic rough appearance

---

## Technical Specifications

### Stack
- **Next.js 14** (App Router)
- **Tailwind CSS**
- **No external icon/animation libraries initially**

### Page Sections (Top to Bottom)

#### 1. **Hero Section**
- 6 feature cards in 2x3 grid
- Each card: different pastel background
- Rough black borders (2-3px)
- Lorem ipsum content
- Newsletter bar at bottom (mint green)

#### 2. **Services Section** 
- Dark navy background (#2B2D42)
- 4 service cards in single row
- White text
- Scattered decorative shapes

#### 3. **Portfolio Section**
- Large media placeholder with play button
- 3 service cards below
- Light background

#### 4. **Team Section**
- Asymmetric grid mixing:
  - 2 team photo cards
  - 2 stat cards (yellow/mint)
  - 1 collaboration image
- "Join Our Team" button

#### 5. **Testimonial Section**
- Single testimonial card
- Orange background
- Newsletter bar repeated

---

## Component Structure

### Essential Components to Create

1. **`RoughCard.tsx`**
   - Props: `color`, `size`, `borderWeight`
   - Handles rough border effect
   - Accepts children for content

2. **`CardGrid.tsx`**
   - Props: `columns`, `gap`, `asymmetric`
   - Responsive grid container
   - Handles layout variations

3. **`NewsletterBar.tsx`**
   - Email input + submit button
   - Mint green background
   - Full-width container

4. **`StatCard.tsx`**
   - Large number display
   - Label text
   - Specific for metrics

5. **`TestimonialCard.tsx`**
   - Quote text
   - Author details
   - Orange background variant

---

## Styling Requirements

### Color Tokens (Tailwind Config)
```
Exact colors to implement:
- cream: #F5F5F0
- navy: #2B2D42  
- pink: #E4B4D6
- purple: #C8A4E6
- yellow: #F5E6A3
- mint: #B4E7CE
- blue: #A8DADC
- orange: #F4A261
```

### Rough Border Implementation
```
1. Create SVG filter in layout.tsx:
   - feTurbulence (frequency: 0.02)
   - feDisplacementMap (scale: 4)
   
2. Apply via CSS class:
   - filter: url(#roughPaper)
   - border: 3px solid black
   - border-radius: 0
   - slight rotation (-0.3deg to 0.3deg)
```

### Grid Specifications
- **Hero**: 2x3 grid, gap-6
- **Services**: 4 columns, gap-8  
- **Portfolio**: 1 + 3 columns
- **Team**: Custom grid-template-areas for asymmetry

---

## Implementation Instructions for Claude Code

### Phase 1: Setup & Base Structure
```
1. Initialize Next.js with TypeScript and Tailwind
2. Configure custom colors in tailwind.config
3. Create base layout with sections
4. Add SVG filter definition
```

### Phase 2: Component Development
```
1. Build RoughCard component with border effect
2. Test with single card
3. Create grid layouts
4. Add content placeholders
```

### Phase 3: Styling Refinement
```
1. Apply exact colors to each card
2. Fine-tune border roughness
3. Add decorative elements (shapes)
4. Implement responsive breakpoints
```

---

## Acceptance Criteria

### Must Have
- [ ] All 5 sections present and styled
- [ ] Rough border effect on all cards
- [ ] Exact color palette match
- [ ] Responsive grid layouts
- [ ] Black borders with organic appearance

### Nice to Have
- [ ] Subtle hover effects
- [ ] Decorative shape elements
- [ ] Different border variations per card

### Out of Scope (For Now)
- Navigation menu
- Additional pages
- Animations
- Form functionality
- Real images/icons

---

## Sample Code Structure for Claude Code

```
/app
  layout.tsx (contains SVG filter definition)
  page.tsx (all sections)
  globals.css (custom rough border classes)

/components
  RoughCard.tsx
  CardGrid.tsx
  NewsletterBar.tsx
  StatCard.tsx
  TestimonialCard.tsx

/lib
  colors.ts (color constants)
  utils.ts (helper functions)
```

---

## Success Metrics
- Visual match to template: 90%+ accuracy
- Distinct rough border effect achieved
- All cards maintain organic, hand-drawn feel
- Page loads in under 2 seconds
- Responsive across all breakpoints

---

## Notes for Implementation
Start with the CSS + SVG filter approach. If the effect isn't rough enough, we can enhance with:
1. Additional CSS transforms
2. Multiple border layers
3. Clip-path variations

The key is achieving that imperfect, artistic look while maintaining clean code and good performance.