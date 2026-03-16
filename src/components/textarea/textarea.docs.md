# Textarea

A multi-line text input with optional auto-resize and character count.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| autoResize | `boolean` | `false` | Auto-adjusts height to content |
| maxLength | `number` | — | Maximum character limit |
| showCount | `boolean` | `false` | Shows character count |
| disabled | `boolean` | `false` | Disables textarea |

## Usage

```tsx
<Textarea placeholder="Write here..." />
<Textarea autoResize placeholder="Auto-grows" />
<Textarea maxLength={100} showCount placeholder="Limited" />
```
