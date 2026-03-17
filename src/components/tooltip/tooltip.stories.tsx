import React, { useEffect } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "./tooltip";

const meta: Meta = {
  title: "Components/Tooltip",
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <button>Hover me</button>
      </TooltipTrigger>
      <TooltipContent>Tooltip text</TooltipContent>
    </Tooltip>
  ),
};

export const Placements: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 24, padding: 80, justifyContent: "center" }}>
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger asChild>
            <button>{side}</button>
          </TooltipTrigger>
          <TooltipContent side={side}>Tooltip on {side}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  ),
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
        <div style={{ background: "#070808", padding: 80 }}>
          <Story />
        </div>
      );
    },
  ],
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <button style={{ color: "#f4f5f7" }}>Dark tooltip</button>
      </TooltipTrigger>
      <TooltipContent>Tooltip in dark mode</TooltipContent>
    </Tooltip>
  ),
};

export const Playground: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <button>Playground trigger</button>
      </TooltipTrigger>
      <TooltipContent>Playground tooltip</TooltipContent>
    </Tooltip>
  ),
};
