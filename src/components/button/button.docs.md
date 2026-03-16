# Button

A clickable button component with solid, outline, and ghost variants.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | `"solid" \| "outline" \| "ghost"` | `"solid"` | Visual style |
| size | `"sm" \| "md" \| "lg"` | `"md"` | Size |
| loading | `boolean` | `false` | Shows spinner, disables interaction |
| disabled | `boolean` | `false` | Disables button |
| asChild | `boolean` | `false` | Render as child element (Radix Slot) |

## Usage

```tsx
<Button variant="solid" size="md">Click me</Button>
<Button variant="outline" loading>Saving...</Button>
<Button asChild><a href="/link">Link Button</a></Button>
```

## Tokens (Level 2)

- `--button-solid-bg-{default|hover|active}` — Solid variant backgrounds
- `--button-outline-{bg|border|text}-default` — Outline variant
- `--button-ghost-{bg|text}-default` — Ghost variant
- `--button-size-{sm|md|lg}-{height|px|font}` — Size dimensions
