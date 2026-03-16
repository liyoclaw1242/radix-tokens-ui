# radix-tokens-ui — Technical Specification

## Overview

A React component library using shadcn registry pattern, CSS Modules, CSS custom properties (Design Tokens), and Radix UI primitives. No Tailwind. No React Context Provider for theming.

## Tech Stack

- **Runtime:** React 19 + TypeScript 5.x
- **Build:** Vite 6
- **Styling:** CSS Modules + CSS custom properties
- **Headless UI:** @radix-ui/react-* primitives
- **Variant API:** class-variance-authority (CVA)
- **Storybook:** 8.x (local only)
- **Package Manager:** pnpm
- **Node:** 22

## Architecture Decisions (Day-1, Immutable)

### 1. Token Naming Convention
```
Level 1: --{category}-{name}-{step}
  Examples: --color-brand-6, --color-neutral-3, --spacing-4, --radius-md

Level 2: --{component}-{variant}-{property}-{state}
  Examples: --button-solid-bg-default, --button-solid-bg-hover, --input-border-focus
```

### 2. CSS Layer Order
```css
@layer tokens, base, components, overrides;
```

### 3. Level 1 / Level 2 Boundary
- Level 1 = ONLY values that change between light/dark or between brands
- Level 2 = stable across themes, references Level 1 via var()

### 4. Data Attribute Conventions
- Follow Radix: `data-state`, `data-disabled`, `data-orientation`
- Custom: `data-theme`, `data-color`, `data-loading`

### 5. CSS Modules Class Naming
- camelCase: `sizeSm`, `sizeMd`, `sizeLg`, `variantSolid`

### 6. Token File Format
- Raw CSS files (no Style Dictionary for MVP)
- Structured for future migration

### 7. Brand Override Mechanism
- Brand files contain ONLY Level 1 tokens that differ from base
- Uninherited tokens fall through to base

### 8. Theme Switching
- Pure CSS: `[data-theme="dark"]` on `<html>`
- No Provider, no React Context
- `useTheme` hook via `useSyncExternalStore` for rare programmatic access

## Color Palette (Based on Bitget Design System)

### Level 1 — Raw Color Scales (10-step)

```
Brand (Teal/Cyan):
  --color-brand-1: #e6f6f9
  --color-brand-2: #a5f8fa
  --color-brand-3: #77e7ed
  --color-brand-4: #4cd4e0
  --color-brand-5: #26bfd4
  --color-brand-6: #03aac7  (primary)
  --color-brand-7: #0083a1
  --color-brand-8: #00607a
  --color-brand-9: #003f54
  --color-brand-10: #00212e

Neutral:
  --color-neutral-1: #f4f5f7
  --color-neutral-2: #eaeaed
  --color-neutral-3: #dedfe0
  --color-neutral-4: #c3c3c7
  --color-neutral-5: #8e8e92
  --color-neutral-6: #57585c
  --color-neutral-7: #38393d
  --color-neutral-8: #252629
  --color-neutral-9: #17181a
  --color-neutral-10: #151517
  --color-neutral-black: #070808
  --color-neutral-white: #ffffff

Green (Success):
  --color-green-1: #e5f9f0
  --color-green-2: #c5f5e3
  --color-green-3: #7de4c0
  --color-green-4: #4fd7ac
  --color-green-5: #26c99b
  --color-green-6: #01bc8d
  --color-green-7: #01a07e
  --color-green-8: #00846c
  --color-green-9: #006859
  --color-green-10: #002420

Red (Error/Danger):
  --color-red-1: #feedec
  --color-red-2: #ffeae6
  --color-red-3: #ffc7bd
  --color-red-4: #ffa094
  --color-red-5: #f45f4f
  --color-red-6: #f1493f
  --color-red-7: #c82a27
  --color-red-8: #a61b1d
  --color-red-9: #800e14
  --color-red-10: #2c1516

Orange (Warning):
  --color-orange-1: #fff5e8
  --color-orange-2: #ffe6c7
  --color-orange-3: #ffd4a6
  --color-orange-4: #ffc084
  --color-orange-5: #ffa963
  --color-orange-6: #ff9142
  --color-orange-7: #d26a29
  --color-orange-8: #a64815
  --color-orange-9: #792c08
  --color-orange-10: #2e1f16

Yellow (Info/VIP):
  --color-yellow-1: #fef9e7
  --color-yellow-2: #fdf3cd
  --color-yellow-3: #fce79c
  --color-yellow-4: #fbda67
  --color-yellow-5: #ffcc32
  --color-yellow-6: #ffb904
  --color-yellow-7: #d29102
  --color-yellow-8: #a67401
  --color-yellow-9: #795e1b
  --color-yellow-10: #663c00

Black Alpha:
  --color-black-alpha-10: rgba(0,0,0,0.1)
  --color-black-alpha-20: rgba(0,0,0,0.2)
  --color-black-alpha-30: rgba(0,0,0,0.3)
  --color-black-alpha-40: rgba(0,0,0,0.4)
  --color-black-alpha-50: rgba(0,0,0,0.5)
  --color-black-alpha-60: rgba(0,0,0,0.6)
  --color-black-alpha-70: rgba(0,0,0,0.7)
  --color-black-alpha-80: rgba(0,0,0,0.8)

White Alpha:
  --color-white-alpha-10: rgba(255,255,255,0.1)
  --color-white-alpha-20: rgba(255,255,255,0.2)
  --color-white-alpha-30: rgba(255,255,255,0.3)
  --color-white-alpha-40: rgba(255,255,255,0.4)
  --color-white-alpha-50: rgba(255,255,255,0.5)
  --color-white-alpha-60: rgba(255,255,255,0.6)
  --color-white-alpha-70: rgba(255,255,255,0.7)
  --color-white-alpha-80: rgba(255,255,255,0.8)
```

### Level 1 — Semantic Colors (Light Theme)
```
--color-bg-primary: var(--color-neutral-white)
--color-bg-secondary: var(--color-neutral-1)
--color-bg-tertiary: var(--color-neutral-1)
--color-bg-inverse: var(--color-neutral-10)
--color-bg-disabled: var(--color-neutral-2)
--color-bg-mask: var(--color-black-alpha-70)

--color-text-primary: var(--color-neutral-10)
--color-text-secondary: var(--color-neutral-6)
--color-text-tertiary: var(--color-neutral-5)
--color-text-disabled: var(--color-neutral-4)
--color-text-inverse: var(--color-neutral-1)

--color-border-subtle: var(--color-neutral-2)
--color-border-strong: var(--color-neutral-3)
--color-border-disabled: var(--color-neutral-3)

--color-focus-ring: var(--color-brand-6)

--color-fn-brand: var(--color-brand-6)
--color-fn-brand-hover: var(--color-brand-5)
--color-fn-brand-active: var(--color-brand-7)
--color-fn-brand-disabled: var(--color-brand-3)
--color-fn-brand-soft: var(--color-brand-1)

--color-fn-success: var(--color-green-6)
--color-fn-success-hover: var(--color-green-5)
--color-fn-success-active: var(--color-green-7)
--color-fn-success-disabled: var(--color-green-3)
--color-fn-success-soft: var(--color-green-1)

--color-fn-error: var(--color-red-6)
--color-fn-error-hover: var(--color-red-5)
--color-fn-error-active: var(--color-red-7)
--color-fn-error-disabled: var(--color-red-3)
--color-fn-error-soft: var(--color-red-1)

--color-fn-warning: var(--color-orange-6)
--color-fn-warning-hover: var(--color-orange-5)
--color-fn-warning-active: var(--color-orange-7)
--color-fn-warning-disabled: var(--color-orange-3)
--color-fn-warning-soft: var(--color-orange-1)
```

### Level 1 — Dark Theme Overrides
```
[data-theme="dark"] {
  --color-bg-primary: var(--color-neutral-black)
  --color-bg-secondary: var(--color-neutral-9)
  --color-bg-tertiary: var(--color-neutral-8)
  --color-bg-inverse: var(--color-neutral-1)
  --color-bg-disabled: var(--color-neutral-7)
  --color-bg-mask: var(--color-black-alpha-70)

  --color-text-primary: var(--color-neutral-1)
  --color-text-secondary: var(--color-neutral-4)
  --color-text-tertiary: var(--color-neutral-5)
  --color-text-disabled: var(--color-neutral-6)
  --color-text-inverse: var(--color-neutral-10)

  --color-border-subtle: var(--color-neutral-8)
  --color-border-strong: var(--color-neutral-7)
  --color-border-disabled: var(--color-neutral-7)
}
```

### Level 1 — Non-Color Tokens
```
Spacing (8px base):
  --spacing-0: 0
  --spacing-1: 4px
  --spacing-2: 8px
  --spacing-3: 12px
  --spacing-4: 16px
  --spacing-5: 20px
  --spacing-6: 24px
  --spacing-8: 32px
  --spacing-10: 40px
  --spacing-12: 48px

Radius:
  --radius-none: 0
  --radius-xs: 2px
  --radius-sm: 4px
  --radius-md: 8px
  --radius-lg: 12px
  --radius-xl: 16px
  --radius-full: 9999px

Typography:
  --font-family: "Helvetica Neue", Helvetica, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", Arial, sans-serif
  --font-size-xs: 11px
  --font-size-sm: 12px
  --font-size-base: 14px
  --font-size-md: 16px
  --font-size-lg: 20px
  --font-size-xl: 24px
  --font-size-2xl: 32px
  --font-weight-normal: 400
  --font-weight-medium: 500
  --font-weight-semibold: 600
  --font-weight-bold: 700
  --line-height-tight: 1.25
  --line-height-normal: 1.5
  --line-height-relaxed: 1.75

Shadows:
  --shadow-sm: 0px 1px 5px 2px rgba(146, 160, 171, 0.1)
  --shadow-md: 0px 6px 18px rgba(146, 160, 171, 0.2)
  --shadow-lg: 0px 10px 32px rgba(146, 160, 171, 0.28)
  --shadow-xl: 0px 12px 40px rgba(146, 160, 171, 0.36)

Z-Index:
  --z-base: 1
  --z-dropdown: 100
  --z-sticky: 200
  --z-overlay: 300
  --z-modal: 400
  --z-toast: 500

Transitions:
  --transition-fast: 150ms ease
  --transition-normal: 200ms ease
  --transition-slow: 300ms cubic-bezier(0.645, 0.045, 0.355, 1)

Component Sizes:
  --size-sm: 24px
  --size-md: 32px
  --size-lg: 40px
  --size-xl: 48px
```

## 16 Components to Implement

1. **Button** — solid/outline/ghost variants, sm/md/lg sizes, loading/disabled states
2. **Input** — default/error/success states, sm/md/lg sizes, prefix/suffix slots
3. **Textarea** — auto-resize option, character count
4. **Select** — Radix Select primitive, searchable option
5. **Checkbox** — Radix Checkbox, indeterminate state
6. **Radio** — Radix RadioGroup
7. **Switch** — Radix Switch
8. **Badge** — solid/subtle/outline variants, status colors
9. **Avatar** — image/fallback/initials, size scale
10. **Card** — header/body/footer slots
11. **Dialog** — Radix Dialog, overlay + content
12. **Tooltip** — Radix Tooltip, placement options
13. **Tabs** — Radix Tabs, indicator animation
14. **Separator** — horizontal/vertical
15. **Skeleton** — pulse animation, various shapes
16. **Alert** — info/success/warning/error variants, with icon + close

## File Structure

```
radix-tokens-ui/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .storybook/
│   ├── main.ts
│   ├── preview.ts
│   └── preview-head.html
├── src/
│   ├── tokens/
│   │   ├── level-1/
│   │   │   ├── colors.css          # Raw color scales
│   │   │   ├── colors.dark.css     # [data-theme="dark"] overrides
│   │   │   ├── semantic.css        # Semantic color aliases (bg, text, border, fn)
│   │   │   ├── spacing.css
│   │   │   ├── typography.css
│   │   │   ├── radius.css
│   │   │   ├── shadows.css
│   │   │   ├── z-index.css
│   │   │   ├── transitions.css
│   │   │   └── sizes.css
│   │   ├── level-2/
│   │   │   ├── button.css
│   │   │   ├── input.css
│   │   │   ├── textarea.css
│   │   │   ├── select.css
│   │   │   ├── checkbox.css
│   │   │   ├── radio.css
│   │   │   ├── switch.css
│   │   │   ├── badge.css
│   │   │   ├── avatar.css
│   │   │   ├── card.css
│   │   │   ├── dialog.css
│   │   │   ├── tooltip.css
│   │   │   ├── tabs.css
│   │   │   ├── separator.css
│   │   │   ├── skeleton.css
│   │   │   └── alert.css
│   │   ├── brands/
│   │   │   └── example-brand.css   # Example brand override
│   │   └── index.css               # @layer tokens; @import all token files
│   ├── styles/
│   │   ├── layers.css              # @layer tokens, base, components, overrides;
│   │   ├── reset.css               # CSS reset in @layer base
│   │   └── global.css              # Entry point: imports layers + tokens
│   ├── hooks/
│   │   └── useTheme.ts
│   ├── lib/
│   │   └── utils.ts                # cn() helper, etc.
│   ├── components/
│   │   ├── button/
│   │   │   ├── button.tsx
│   │   │   ├── button.module.css
│   │   │   ├── button.stories.tsx
│   │   │   └── button.docs.md
│   │   ├── input/
│   │   │   ├── input.tsx
│   │   │   ├── input.module.css
│   │   │   ├── input.stories.tsx
│   │   │   └── input.docs.md
│   │   └── ... (same pattern for all 16)
│   └── index.ts                    # Barrel export
├── SPEC.md                         # This file
└── README.md
```

## Component Implementation Pattern

Every component follows this pattern:

### TypeScript (component.tsx)
```tsx
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./component.module.css";

const componentVariants = cva(styles.base, {
  variants: {
    variant: { solid: styles.solid, outline: styles.outline },
    size: { sm: styles.sizeSm, md: styles.sizeMd, lg: styles.sizeLg },
  },
  defaultVariants: { variant: "solid", size: "md" },
});

export interface ComponentProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof componentVariants> {
  // component-specific props
}

export const Component = React.forwardRef<HTMLElement, ComponentProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <element
        className={[componentVariants({ variant, size }), className].filter(Boolean).join(" ")}
        ref={ref}
        {...props}
      />
    );
  }
);
Component.displayName = "Component";
```

### CSS Module (component.module.css)
```css
@layer components {
  .base {
    /* layout + structure using token vars */
  }
  .base:focus-visible {
    box-shadow: 0 0 0 2px var(--color-bg-primary), 0 0 0 4px var(--color-focus-ring);
  }
  .base[data-disabled] {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }

  /* Variants */
  .solid { /* token refs */ }
  .solid:hover:not([data-disabled]) { /* hover tokens */ }

  /* Sizes */
  .sizeSm { /* size tokens */ }
  .sizeMd { /* size tokens */ }
  .sizeLg { /* size tokens */ }
}
```

### Level 2 Tokens (tokens/level-2/component.css)
```css
@layer tokens {
  :root {
    --component-solid-bg-default: var(--color-fn-brand);
    --component-solid-bg-hover: var(--color-fn-brand-hover);
    --component-solid-bg-active: var(--color-fn-brand-active);
    --component-solid-text-default: var(--color-neutral-white);
    /* ... */
  }
}
```

## CSS Reset

Use a minimal modern reset in `@layer base`:
- `*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }`
- `-webkit-font-smoothing: antialiased`
- `img, picture, video, canvas, svg { display: block; max-width: 100%; }`
- `input, button, textarea, select { font: inherit; }`
- `p, h1, h2, h3, h4, h5, h6 { overflow-wrap: break-word; }`
- `body { font-family: var(--font-family); color: var(--color-text-primary); background: var(--color-bg-primary); line-height: var(--line-height-normal); }`

## useTheme Hook

```tsx
import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  const mo = new MutationObserver(callback);
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => mo.disconnect();
}

function getSnapshot() {
  return document.documentElement.getAttribute("data-theme") || "light";
}

function getServerSnapshot() {
  return "light";
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setTheme = (newTheme: "light" | "dark") => {
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return { theme, setTheme, toggleTheme } as const;
}
```

## Storybook Configuration

- Configure CSS Modules support (Vite handles this natively)
- Import global.css in preview.ts
- Add theme switcher decorator (light/dark toggle in toolbar)
- Configure viewport addon for responsive testing
- CSS Modules dev class names: `[name]_[local]` format in Vite config

## Storybook Stories Pattern

Each component story file should include:
1. **Default** — basic usage
2. **Variants** — all variant options
3. **Sizes** — all size options
4. **States** — disabled, loading, error, etc.
5. **Dark Mode** — with data-theme="dark" wrapper
6. **Playground** — all controls exposed via args

## Quality Checklist

For each component:
- [ ] TypeScript types exported
- [ ] forwardRef implemented
- [ ] CVA variants with type inference
- [ ] All states handled (hover, focus, disabled, loading where applicable)
- [ ] Level 2 tokens defined and used
- [ ] CSS Module with @layer components
- [ ] Storybook stories covering all variants/sizes/states
- [ ] Dark mode working via token cascade
- [ ] data-* attributes for states (not className)
- [ ] Radix primitive used where applicable
- [ ] docs.md AI-readable documentation

## IMPORTANT IMPLEMENTATION NOTES

1. ALL CSS must be wrapped in @layer:
   - Token definitions → `@layer tokens { ... }`
   - Reset styles → `@layer base { ... }`
   - Component styles → `@layer components { ... }`

2. Level 2 tokens MUST reference Level 1 via var(). Never hardcode values in Level 2.

3. CSS Modules class names use camelCase: `sizeSm`, not `size-sm`.

4. States use data attributes, not className: `data-disabled`, `data-loading`.

5. No inline styles. All visual properties come from tokens.

6. The cn() utility is just: `(...classes: (string | undefined | false)[]) => classes.filter(Boolean).join(" ")`

7. Configure vite.config.ts with CSS Modules generateScopedName: `[name]_[local]` for dev readability.
