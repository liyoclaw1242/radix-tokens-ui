import React, { useEffect } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "./select";

const meta: Meta<typeof SelectTrigger> = {
  title: "Components/Select",
  component: SelectTrigger,
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof SelectTrigger>;

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "grape", label: "Grape" },
  { value: "orange", label: "Orange" },
];

const SelectDemo = ({ size, disabled }: { size?: "sm" | "md" | "lg"; disabled?: boolean }) => (
  <Select disabled={disabled}>
    <SelectTrigger size={size} style={{ width: 200 }}>
      <SelectValue placeholder="Select a fruit…" />
    </SelectTrigger>
    <SelectContent>
      {fruits.map((f) => (
        <SelectItem key={f.value} value={f.value}>
          {f.label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);

export const Default: Story = {
  render: () => <SelectDemo />,
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "start" }}>
      <SelectDemo size="sm" />
      <SelectDemo size="md" />
      <SelectDemo size="lg" />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => <SelectDemo disabled />,
};

export const DarkMode: Story = {
  decorators: [
    (Story) => {
      useEffect(() => {
        document.documentElement.setAttribute("data-theme", "dark");
        return () => {
          document.documentElement.setAttribute("data-theme", "light");
        };
      }, []);
      return (
        <div style={{ background: "#070808", padding: 24 }}>
          <Story />
        </div>
      );
    },
  ],
  render: () => <SelectDemo />,
};

export const Playground: Story = {
  render: (args) => <SelectDemo size={args.size as any} disabled={args.disabled} />,
  args: {
    size: "md",
    disabled: false,
  },
};
