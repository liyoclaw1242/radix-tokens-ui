import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./badge";

const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
  argTypes: {
    variant: { control: "select", options: ["solid", "subtle", "outline"] },
    color: { control: "select", options: ["brand", "success", "error", "warning"] },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: { children: "Badge" },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8 }}>
      <Badge variant="solid">Solid</Badge>
      <Badge variant="subtle">Subtle</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {(["solid", "subtle", "outline"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 8 }}>
          <Badge variant={variant} color="brand">Brand</Badge>
          <Badge variant={variant} color="success">Success</Badge>
          <Badge variant={variant} color="error">Error</Badge>
          <Badge variant={variant} color="warning">Warning</Badge>
        </div>
      ))}
    </div>
  ),
};

export const Playground: Story = {
  args: {
    children: "Playground",
    variant: "solid",
    color: "brand",
  },
};
