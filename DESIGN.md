# Design

## Overview
Axiomara is a product-surface educational tool. Design serves clarity and learning. Every visual decision should reduce cognitive load, not add decoration.

## Colors
- **Primary:** Slate 900 (#0f172a) for text, headings, emphasis
- **Background:** White (#ffffff) / Dark mode: Slate 950 (#020617)
- **Surface:** Slate 50 (#f8fafc) for cards and panels / Dark: Slate 900 (#0f172a)
- **Border:** Slate 200 (#e2e8f0) / Dark: Slate 800 (#1e293b)
- **Accent:** Emerald 600 (#059669) for interactive elements and success states
- **Accent muted:** Emerald 50 (#ecfdf5) for subtle highlights / Dark: Emerald 950 (#022c22)
- **Info:** Sky 600 (#0284c7) for informational indicators
- **Warning:** Amber 500 (#f59e0b) for caution states
- **Error:** Rose 600 (#e11d48) for destructive actions and errors

## Typography
- **Primary:** Inter (system fallback: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif)
- **Mono:** JetBrains Mono (fallback: "SF Mono", "Fira Code", monospace) — code, formulas, mathematical notation
- **Scale:**
  - Display: 2.25rem / 2.5rem, font-weight 700, tracking -0.025em
  - H1: 1.875rem / 2.25rem, font-weight 600, tracking -0.02em
  - H2: 1.5rem / 2rem, font-weight 600, tracking -0.015em
  - H3: 1.25rem / 1.75rem, font-weight 600
  - Body: 1rem / 1.5rem, font-weight 400
  - Small: 0.875rem / 1.25rem, font-weight 400
  - Caption: 0.75rem / 1rem, font-weight 500

## Elevation
- **None:** No shadow for most surfaces
- **Subtle:** 0 1px 2px rgba(0,0,0,0.05) for cards on hover
- **Medium:** 0 4px 6px -1px rgba(0,0,0,0.1) for dropdowns, dialogs

## Radii
- **Small:** 0.375rem (6px) — buttons, badges, small elements
- **Medium:** 0.5rem (8px) — cards, inputs
- **Large:** 0.75rem (12px) — modals, panels
- **Full:** 9999px — avatars, status dots

## Spacing
Follow Tailwind default scale. Minimum interactive target: 44px (accessibility).

## Components
- Cards with subtle borders, no heavy shadows
- Tabs for module switching within a page
- Input fields with clear labels and helper text
- Buttons: primary (emerald), secondary (slate), ghost, destructive (rose)
- Badge for status and tags
- Scroll area for overflow content
- Separator for visual breaks
- Tooltip for hints and explanations

## Do's
- Use mathematical notation (KaTeX) for all formulas and expressions
- Provide clear labels and explanations for every interactive element
- Use color sparingly — only for emphasis, status, and interaction
- Maintain consistent spacing and alignment
- Support both light and dark themes
- Show visual feedback on every user action
- Keep density appropriate for educational content — not too sparse, not cramped

## Don'ts
- No decorative gradients or glass effects
- No unnecessary animations or transitions
- No generic icons without context
- No color-only indicators (always pair with text or icon)
- No overwhelming amounts of information at once
- No hype language or marketing copy
