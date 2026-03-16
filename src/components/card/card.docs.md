# Card

A container component with header, body, and footer composition.

## Sub-Components

| Component | Description |
|-----------|-------------|
| `Card` | Root container |
| `CardHeader` | Top section with title and description |
| `CardTitle` | Heading element (h3) |
| `CardDescription` | Subtitle/description paragraph |
| `CardContent` | Main body area |
| `CardFooter` | Bottom section for actions |

## Usage

```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description text</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Body content</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

## Tokens (Level 2)

- `--card-{bg|border|shadow|radius|padding}` — Container styling
- `--card-title-{font|weight|color}` — Title typography
- `--card-description-{font|color}` — Description typography
- `--card-{header|content|footer}-padding` — Section spacing
