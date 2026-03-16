# Select

A dropdown select component built on Radix UI Select primitive.

## Sub-Components

| Component | Description |
|-----------|-------------|
| `Select` | Root — wraps all parts, controls open state |
| `SelectTrigger` | Button that opens the dropdown |
| `SelectValue` | Displays the selected value or placeholder |
| `SelectContent` | Dropdown panel (portalled) |
| `SelectItem` | Individual option |
| `SelectGroup` | Groups items together |

## Props (SelectTrigger)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| size | `"sm" \| "md" \| "lg"` | `"md"` | Trigger size |

## Props (Select — Root)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| disabled | `boolean` | `false` | Disables the select |
| value | `string` | — | Controlled value |
| onValueChange | `(value: string) => void` | — | Value change handler |
| placeholder | `string` | — | Placeholder via SelectValue |

## Usage

```tsx
<Select>
  <SelectTrigger size="md">
    <SelectValue placeholder="Choose…" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="one">One</SelectItem>
    <SelectItem value="two">Two</SelectItem>
  </SelectContent>
</Select>
```

## Tokens (Level 2)

- `--select-trigger-{bg|border|text}-{default|hover|focus|placeholder}` — Trigger styles
- `--select-content-{bg|border|shadow}` — Dropdown content
- `--select-item-{bg|text}-{default|hover|focus}` — Item states
- `--select-size-{sm|md|lg}-{height|px|font}` — Size dimensions
