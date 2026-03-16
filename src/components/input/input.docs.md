# Input

A text input with prefix/suffix slots and validation states.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| size | `"sm" \| "md" \| "lg"` | `"md"` | Size |
| state | `"default" \| "error" \| "success"` | `"default"` | Validation state |
| prefix | `ReactNode` | — | Left slot content |
| suffix | `ReactNode` | — | Right slot content |
| disabled | `boolean` | `false` | Disables input |

## Usage

```tsx
<Input placeholder="Email" />
<Input state="error" placeholder="Invalid" />
<Input prefix="$" suffix=".00" placeholder="0" />
```
