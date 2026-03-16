import type { Meta, StoryObj } from "@storybook/react";
import { Skeleton } from "./skeleton";

const meta: Meta<typeof Skeleton> = {
  title: "Components/Skeleton",
  component: Skeleton,
  argTypes: {
    variant: { control: "select", options: ["rectangle", "circle"] },
  },
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Default: Story = {
  render: () => <Skeleton style={{ width: 200, height: 20 }} />,
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Skeleton variant="rectangle" style={{ width: 200, height: 20 }} />
      <Skeleton variant="circle" style={{ width: 48, height: 48 }} />
    </div>
  ),
};

export const CardSkeleton: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Skeleton variant="circle" style={{ width: 40, height: 40 }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <Skeleton style={{ width: 160, height: 14 }} />
        <Skeleton style={{ width: 100, height: 14 }} />
      </div>
    </div>
  ),
};

export const DarkMode: Story = {
  render: () => (
    <div data-theme="dark" style={{ background: "#070808", padding: 24 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <Skeleton variant="circle" style={{ width: 40, height: 40 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Skeleton style={{ width: 160, height: 14 }} />
          <Skeleton style={{ width: 100, height: 14 }} />
        </div>
      </div>
    </div>
  ),
};

export const Playground: Story = {
  args: {
    variant: "rectangle",
    style: { width: 200, height: 20 },
  },
};
