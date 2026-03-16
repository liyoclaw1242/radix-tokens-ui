# Radio

A radio group built on Radix UI RadioGroup primitive.

## Components

### RadioGroup
Container for radio items.

### RadioGroupItem
Individual radio option.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | `string` | required | Option value |
| label | `string` | — | Text label |
| disabled | `boolean` | `false` | Disables item |

## Usage

```tsx
<RadioGroup defaultValue="a" onValueChange={setValue}>
  <RadioGroupItem value="a" label="Option A" />
  <RadioGroupItem value="b" label="Option B" />
</RadioGroup>
```
