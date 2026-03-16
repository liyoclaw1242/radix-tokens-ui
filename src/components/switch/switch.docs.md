# Switch

A toggle switch built on Radix UI Switch primitive.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| label | `string` | — | Text label |
| checked | `boolean` | — | Controlled state |
| disabled | `boolean` | `false` | Disables switch |
| onCheckedChange | `(checked) => void` | — | Change handler |

## Usage

```tsx
<Switch label="Dark mode" />
<Switch checked={enabled} onCheckedChange={setEnabled} />
```
