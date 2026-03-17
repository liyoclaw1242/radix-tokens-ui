import React, { useEffect } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "./dialog";

const meta: Meta = {
  title: "Components/Dialog",
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <button>Open Dialog</button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dialog Title</DialogTitle>
          <DialogDescription>This is a description of the dialog.</DialogDescription>
        </DialogHeader>
        <p>Dialog body content goes here.</p>
        <DialogFooter>
          <button>Cancel</button>
          <button>Confirm</button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <button>Open Long Dialog</button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Scrollable Dialog</DialogTitle>
          <DialogDescription>This dialog has a lot of content.</DialogDescription>
        </DialogHeader>
        {Array.from({ length: 20 }, (_, i) => (
          <p key={i} style={{ marginBottom: 12 }}>
            Paragraph {i + 1}. Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        ))}
        <DialogFooter>
          <button>Close</button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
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
        <div style={{ background: "#070808", padding: 24 }}>
          <Story />
        </div>
      );
    },
  ],
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <button style={{ color: "#f4f5f7" }}>Open Dark Dialog</button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dark Dialog</DialogTitle>
          <DialogDescription>Dark mode dialog via token cascade.</DialogDescription>
        </DialogHeader>
        <p>Content in dark mode.</p>
      </DialogContent>
    </Dialog>
  ),
};

export const Playground: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <button>Open</button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Playground</DialogTitle>
          <DialogDescription>Experiment with the dialog.</DialogDescription>
        </DialogHeader>
        <p>Content here.</p>
      </DialogContent>
    </Dialog>
  ),
};
