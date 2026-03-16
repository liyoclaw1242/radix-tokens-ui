import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./input";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    state: { control: "select", options: ["default", "error", "success"] },
    disabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: { placeholder: "Enter text..." },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 300 }}>
      <Input size="sm" placeholder="Small" />
      <Input size="md" placeholder="Medium" />
      <Input size="lg" placeholder="Large" />
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 300 }}>
      <Input placeholder="Default" />
      <Input state="error" placeholder="Error state" />
      <Input state="success" placeholder="Success state" />
      <Input disabled placeholder="Disabled" />
    </div>
  ),
};

export const WithPrefixSuffix: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 300 }}>
      <Input prefix="$" placeholder="Amount" />
      <Input suffix=".com" placeholder="Domain" />
      <Input prefix="🔍" suffix="⌘K" placeholder="Search..." />
    </div>
  ),
};

export const Playground: Story = {
  args: {
    placeholder: "Playground input",
    size: "md",
    state: "default",
    disabled: false,
  },
};
