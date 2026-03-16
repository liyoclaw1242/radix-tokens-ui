import type { Meta, StoryObj } from "@storybook/react";
import { Separator } from "./separator";

const meta: Meta<typeof Separator> = {
  title: "Components/Separator",
  component: Separator,
  argTypes: {
    orientation: { control: "select", options: ["horizontal", "vertical"] },
  },
};

export default meta;
type Story = StoryObj<typeof Separator>;

export const Default: Story = {
  render: () => (
    <div style={{ width: 300 }}>
      <p>Above</p>
      <Separator style={{ margin: "12px 0" }} />
      <p>Below</p>
    </div>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <div style={{ width: 300 }}>
      <p>Section 1</p>
      <Separator orientation="horizontal" style={{ margin: "12px 0" }} />
      <p>Section 2</p>
      <Separator orientation="horizontal" style={{ margin: "12px 0" }} />
      <p>Section 3</p>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 12, height: 40 }}>
      <span>Left</span>
      <Separator orientation="vertical" />
      <span>Right</span>
    </div>
  ),
};

export const DarkMode: Story = {
  render: () => (
    <div data-theme="dark" style={{ background: "#070808", padding: 24, color: "#f4f5f7" }}>
      <p>Dark section 1</p>
      <Separator style={{ margin: "12px 0" }} />
      <p>Dark section 2</p>
    </div>
  ),
};

export const Playground: Story = {
  args: {
    orientation: "horizontal",
  },
  render: (args) => (
    <div style={{ display: "flex", alignItems: "center", height: 40, width: 300 }}>
      {args.orientation === "horizontal" ? (
        <div style={{ width: "100%" }}>
          <p>Above</p>
          <Separator orientation={args.orientation} style={{ margin: "12px 0" }} />
          <p>Below</p>
        </div>
      ) : (
        <>
          <span>Left</span>
          <Separator orientation={args.orientation} style={{ margin: "0 12px" }} />
          <span>Right</span>
        </>
      )}
    </div>
  ),
};
