# Tabs

A tabbed navigation component built on Radix UI Tabs primitive.

## Sub-Components

| Component | Description |
|-----------|-------------|
| `Tabs` | Root — controls active tab |
| `TabsList` | Container for tab triggers |
| `TabsTrigger` | Individual tab button |
| `TabsContent` | Panel content for each tab |

## Props (Tabs — Root)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| defaultValue | `string` | — | Default active tab |
| value | `string` | — | Controlled active tab |
| onValueChange | `(value: string) => void` | — | Tab change handler |

## Usage

```tsx
<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
</Tabs>
```

## Tokens (Level 2)

- `--tabs-list-border` — Bottom border of tab list
- `--tabs-trigger-text-{default|active|hover}` — Trigger text colors
- `--tabs-trigger-indicator` — Active indicator color
- `--tabs-trigger-{font|font-weight|px|py}` — Trigger dimensions
- `--tabs-content-padding` — Content area padding
