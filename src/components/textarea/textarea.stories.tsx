import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Textarea } from "./textarea";

const meta: Meta<typeof Textarea> = {
  title: "Components/Textarea",
  component: Textarea,
  argTypes: {
    autoResize: { control: "boolean" },
    showCount: { control: "boolean" },
    disabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  args: { placeholder: "Type something..." },
};

export const AutoResize: Story = {
  args: { placeholder: "Auto-resize textarea...", autoResize: true },
};

export const WithCount: Story = {
  render: () => {
    const [value, setValue] = useState("");
    return (
      <Textarea
        placeholder="Max 100 chars"
        maxLength={100}
        showCount
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    );
  },
};

export const States: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 300 }}>
      <Textarea placeholder="Default" />
      <Textarea disabled placeholder="Disabled" />
    </div>
  ),
};

export const Playground: Story = {
  args: {
    placeholder: "Playground",
    autoResize: false,
    showCount: false,
    disabled: false,
  },
};
