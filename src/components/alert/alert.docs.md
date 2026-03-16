# Alert

A status alert component with info, success, warning, and error variants.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| color | `"info" \| "success" \| "warning" \| "error"` | `"info"` | Color variant |
| icon | `ReactNode` | — | Icon element |
| title | `ReactNode` | — | Alert title |
| description | `ReactNode` | — | Alert description |
| onClose | `() => void` | — | Shows close button when provided |

## Usage

```tsx
<Alert
  color="success"
  icon={<CheckIcon />}
  title="Saved"
  description="Your changes have been saved."
  onClose={() => setOpen(false)}
/>
```

## Tokens (Level 2)

- `--alert-{info|success|warning|error}-{bg|border|icon|title}` — Color variants
- `--alert-{text|description}` — Text colors
- `--alert-{radius|padding|gap}` — Layout
- `--alert-title-{font|weight}` — Title typography
- `--alert-close-color{|-hover}` — Close button
