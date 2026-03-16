# Skeleton

A loading placeholder with pulse animation.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | `"rectangle" \| "circle"` | `"rectangle"` | Shape |
| style | `CSSProperties` | — | Set width/height via style |

## Usage

```tsx
<Skeleton style={{ width: 200, height: 20 }} />
<Skeleton variant="circle" style={{ width: 48, height: 48 }} />
```

## Tokens (Level 2)

- `--skeleton-bg` — Base background color
- `--skeleton-bg-highlight` — Pulse highlight color
- `--skeleton-radius` — Rectangle border radius
