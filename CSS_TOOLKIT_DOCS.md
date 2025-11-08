# CSS Toolkit Documentation

This document explains all the CSS toolkits and components available in the portfolio system.

## Table of Contents

1. [Code Display](#code-display)
2. [Charts & Graphs](#charts--graphs)
3. [UI Components](#ui-components)
4. [Animations](#animations)

---

## Code Display

### Syntax Highlighting Display

**Location:** `src/components/CssToolkit.tsx` - Code Display Section

**Features:**
- Monospace font styling for code readability
- Dark theme background
- Copy to clipboard functionality
- Responsive design

**CSS Classes:**
- `.code-display` - Main container for code blocks
- Uses Monaco/Menlo font family for professional code appearance

**Usage:**
```tsx
<pre className="code-display bg-gray-900 rounded-lg p-6">
  <code>{yourCode}</code>
</pre>
```

**Explanation:**
The code display uses pure CSS for styling. It provides a clean, readable format for showcasing code snippets without requiring external syntax highlighting libraries. The monospace font ensures consistent character spacing, making code easier to read.

---

## Charts & Graphs

### 1. Bar Charts

**Location:** `src/components/CssToolkit.tsx` - Charts Section

**Features:**
- Pure CSS implementation using flexbox
- Animated progress bars with Framer Motion
- Gradient color support
- Percentage labels
- Responsive design

**CSS Classes:**
- `.progress-bar` - Container for bar chart
- `.progress-fill` - Animated fill bar

**How it works:**
- Uses CSS `width` property with percentage values
- Framer Motion animates the width from 0 to target percentage
- Each bar can have custom colors via Tailwind classes

**Example:**
```tsx
<div className="h-4 bg-gray-700 rounded-full">
  <motion.div
    className="h-full bg-blue-500 rounded-full"
    style={{ width: '75%' }}
  />
</div>
```

### 2. Pie Charts

**Location:** `src/components/CssToolkit.tsx` - Charts Section

**Features:**
- CSS conic gradients for circular charts
- No JavaScript required for rendering
- Percentage display in center
- Customizable colors via CSS variables

**CSS Classes:**
- `.pie-chart` - Outer circle with conic gradient
- `.pie-chart-inner` - Inner circle for percentage display

**How it works:**
- Uses CSS `conic-gradient()` to create pie slices
- CSS custom properties (`--percentage`) control the slice size
- Inner circle displays the percentage value

**Example:**
```css
.pie-chart {
  background: conic-gradient(
    #3b82f6 0% calc(var(--percentage) * 1%),
    #374151 calc(var(--percentage) * 1%) 100%
  );
}
```

**Explanation:**
Pie charts use CSS conic gradients, which create circular color transitions. The gradient starts at 0% and extends to the percentage value, creating a pie slice effect. This is a pure CSS solution that doesn't require canvas or SVG.

---

## UI Components

### 1. Buttons

**Location:** `src/index.css` - Button Styles

**Variants:**
- `.btn-primary` - Solid blue button with hover effects
- `.btn-secondary` - Gray button with subtle hover
- `.btn-outline` - Outlined button with border
- `.btn-gradient` - Gradient background button
- `.btn-icon` - Button with icon support

**Features:**
- Smooth hover transitions
- Shadow effects on hover
- Responsive padding and sizing
- Accessible focus states

**CSS Properties Used:**
- `transition-all` - Smooth animations
- `hover:shadow-lg` - Elevation on hover
- `bg-gradient-to-r` - Gradient backgrounds

### 2. Badges

**Location:** `src/index.css` - Badge Styles

**Variants:**
- `.badge-primary` - Blue badge
- `.badge-success` - Green badge
- `.badge-warning` - Yellow badge
- `.badge-error` - Red badge
- `.badge-info` - Cyan badge

**Features:**
- Rounded pill shape
- Semi-transparent backgrounds
- Colored borders
- Small, compact design

**Usage:**
```tsx
<span className="badge badge-primary">Primary</span>
```

### 3. Cards

**Location:** `src/index.css` - Card Styles

**Variants:**
- `.toolkit-card` - Standard card with hover effects
- `.toolkit-card-gradient` - Card with gradient background
- `.toolkit-card-border` - Card with animated border

**Features:**
- Glassmorphism effect (backdrop blur)
- Hover scale and shadow effects
- Animated borders using pseudo-elements
- Responsive padding

**Animated Border Explanation:**
The animated border uses CSS `::before` pseudo-element with:
- Gradient background
- CSS mask for border-only display
- Keyframe animation for rotating gradient

### 4. Accordion

**Location:** `src/index.css` - Accordion Styles

**Features:**
- Smooth expand/collapse animations
- Rotating icon indicator
- Max-height transitions
- Overflow handling

**CSS Classes:**
- `.accordion-item` - Container
- `.accordion-header` - Clickable header
- `.accordion-content` - Collapsible content
- `.accordion-icon` - Rotating + icon

**How it works:**
- Uses `max-height` transition for smooth animation
- Icon rotates 45 degrees when open
- Content visibility controlled by `max-height` and `overflow`

### 5. Tooltips

**Location:** `src/index.css` - Tooltip Styles

**Features:**
- Pure CSS implementation (no JavaScript)
- Multiple positions (top, bottom, left, right)
- Smooth fade-in animations
- Pointer-events handling

**CSS Classes:**
- `.tooltip-container` - Wrapper element
- `.tooltip` - Tooltip content
- `.tooltip-top` - Position modifier
- `.tooltip-left` - Position modifier

**How it works:**
- Uses `:hover` pseudo-class on container
- Absolute positioning for placement
- Opacity and visibility transitions
- `pointer-events: none` prevents interaction

**Explanation:**
Tooltips are positioned using absolute positioning relative to the container. The hover state on the container triggers the tooltip visibility, creating a pure CSS solution.

### 6. Modal

**Location:** `src/components/CssToolkit.tsx` - Modal Component

**Features:**
- Backdrop blur effect
- Smooth scale animations
- Click outside to close
- Framer Motion integration

**CSS Properties:**
- `backdrop-blur-sm` - Blurred background
- `bg-black/70` - Semi-transparent overlay
- Scale transforms for entrance animation

---

## Animations

### 1. Loading Spinners

**Location:** `src/index.css` - Spinner Styles

**Types:**
- `.spinner-primary` - Rotating border spinner
- `.spinner-pulse` - Pulsing circle
- `.spinner-bounce` - Bouncing dots
- `.spinner-wave` - Wave animation

**Keyframe Animations:**
- `spin` - 360-degree rotation
- `pulse` - Scale and opacity changes
- `bounce` - Scale animation for dots
- `wave` - Vertical scale animation

**How they work:**
- Border spinner: Rotates border-top color
- Pulse: Scales and fades the element
- Bounce: Uses pseudo-elements with staggered delays
- Wave: Vertical scaling with delays

### 2. Progress Bars

**Location:** `src/index.css` - Progress Bar Styles

**Variants:**
- Standard progress bar
- Striped progress bar (animated stripes)
- Gradient progress bar

**Features:**
- Smooth width transitions
- Animated background patterns
- Gradient fills

**Striped Animation:**
Uses repeating linear gradient with animation to create moving stripes effect.

### 3. Hover Effects

**Location:** `src/index.css` - Hover Effect Styles

**Types:**
- `.hover-lift` - Lifts element on hover
- `.hover-glow` - Adds glow shadow
- `.hover-rotate` - Rotates element slightly

**CSS Transforms:**
- `translateY(-2px)` - Lift effect
- `shadow-2xl` - Glow effect
- `rotate(3deg)` - Rotation effect

### 4. Keyframe Animations

**Location:** `src/index.css` - Keyframe Definitions

**Animations:**
- `slide` - Horizontal sliding motion
- `rotate` - Continuous rotation
- `pulse-custom` - Custom pulse with scale
- `bounce-custom` - Vertical bouncing

**Usage:**
```tsx
<div className="animated-box animate-slide"></div>
```

---

## CSS Techniques Used

### 1. CSS Custom Properties (Variables)
Used for dynamic values like pie chart percentages:
```css
--percentage: 75;
```

### 2. Conic Gradients
For pie charts and circular progress:
```css
background: conic-gradient(color1 0% 50%, color2 50% 100%);
```

### 3. CSS Masks
For animated borders:
```css
-webkit-mask: linear-gradient(#fff 0 0) content-box;
mask-composite: exclude;
```

### 4. Pseudo-elements
For spinners, borders, and decorative elements:
```css
.element::before {
  content: '';
  /* styles */
}
```

### 5. Backdrop Filters
For glassmorphism effects:
```css
backdrop-blur-sm;
```

### 6. Transform Properties
For animations and hover effects:
```css
transform: translateY(-2px) rotate(3deg) scale(1.05);
```

---

## Performance Considerations

1. **Pure CSS Solutions**: Most components use pure CSS, reducing JavaScript overhead
2. **GPU Acceleration**: Transforms and opacity changes use GPU acceleration
3. **Will-change**: Can be added for frequently animated elements
4. **Reduced Motion**: Respects `prefers-reduced-motion` media query

---

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS Grid and Flexbox support required
- Conic gradients require modern browser support
- Backdrop filters may need vendor prefixes for older browsers

---

## Customization

All toolkit components can be customized by:
1. Modifying CSS classes in `src/index.css`
2. Adjusting Tailwind utility classes
3. Changing color schemes in `tailwind.config.js`
4. Modifying animation durations and delays

---

## Best Practices

1. Use semantic HTML for accessibility
2. Provide fallbacks for animations
3. Test with reduced motion preferences
4. Ensure sufficient color contrast
5. Use appropriate ARIA labels for interactive elements

