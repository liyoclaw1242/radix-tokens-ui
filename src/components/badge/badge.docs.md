# Badge

A small label for status or categorization.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | `"solid" \| "subtle" \| "outline"` | `"solid"` | Visual style |
| color | `"brand" \| "success" \| "error" \| "warning"` | `"brand"` | Status color |

## Usage

```tsx
<Badge>Default</Badge>
<Badge variant="subtle" color="success">Active</Badge>
<Badge variant="outline" color="error">Failed</Badge>
```
