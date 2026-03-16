# Tooltip

A popup hint component built on Radix UI Tooltip primitive.

## Sub-Components

| Component | Description |
|-----------|-------------|
| `TooltipProvider` | Wraps app — provides global delay settings |
| `Tooltip` | Root — controls open state |
| `TooltipTrigger` | Element that triggers the tooltip |
| `TooltipContent` | Tooltip popup with arrow |

## Props (TooltipContent)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| side | `"top" \| "right" \| "bottom" \| "left"` | `"top"` | Placement |
| sideOffset | `number` | `6` | Distance from trigger |

## Usage

```tsx
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button>Hover me</Button>
    </TooltipTrigger>
    <TooltipContent side="top">Helpful tip</TooltipContent>
  </Tooltip>
</TooltipProvider>
```

## Tokens (Level 2)

- `--tooltip-{bg|text|font|radius|shadow}` — Content styling
- `--tooltip-{px|py}` — Padding
- `--tooltip-arrow-fill` — Arrow color
