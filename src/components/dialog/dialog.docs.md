# Dialog

A modal dialog component built on Radix UI Dialog primitive.

## Sub-Components

| Component | Description |
|-----------|-------------|
| `Dialog` | Root — controls open/close state |
| `DialogTrigger` | Opens the dialog |
| `DialogContent` | Modal content (portalled, with overlay + close button) |
| `DialogHeader` | Header wrapper |
| `DialogTitle` | Title heading |
| `DialogDescription` | Description text |
| `DialogFooter` | Footer with action buttons |

## Usage

```tsx
<Dialog>
  <DialogTrigger asChild>
    <Button>Open</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
      <DialogDescription>Description</DialogDescription>
    </DialogHeader>
    <p>Body</p>
    <DialogFooter>
      <Button variant="outline">Cancel</Button>
      <Button>Confirm</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

## Tokens (Level 2)

- `--dialog-overlay-bg` — Overlay mask color
- `--dialog-content-{bg|shadow|radius|padding|width}` — Content panel
- `--dialog-title-{font|weight|color}` — Title typography
- `--dialog-description-{font|color}` — Description typography
- `--dialog-close-color{|-hover}` — Close button
