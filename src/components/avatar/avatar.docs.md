# Avatar

Displays a user avatar with image, initials fallback, or custom fallback content.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| size | `"sm" \| "md" \| "lg" \| "xl"` | `"md"` | Size |
| src | `string` | — | Image URL |
| alt | `string` | — | Image alt text |
| name | `string` | — | Name for initials fallback |
| fallback | `ReactNode` | — | Custom fallback content |

## Usage

```tsx
<Avatar src="/photo.jpg" alt="User" />
<Avatar name="John Doe" size="lg" />
<Avatar fallback="🎉" />
```
