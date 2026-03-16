# Checkbox

A checkbox built on Radix UI Checkbox primitive with indeterminate support.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| label | `string` | — | Text label |
| checked | `boolean \| "indeterminate"` | — | Controlled state |
| disabled | `boolean` | `false` | Disables checkbox |
| onCheckedChange | `(checked) => void` | — | Change handler |

## Usage

```tsx
<Checkbox label="Remember me" />
<Checkbox checked="indeterminate" label="Select all" />
```
