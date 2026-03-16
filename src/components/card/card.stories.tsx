import type { Meta, StoryObj } from "@storybook/react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "./card";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <Card style={{ width: 350 }}>
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card description goes here.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Card content body text.</p>
      </CardContent>
      <CardFooter>
        <button>Action</button>
      </CardFooter>
    </Card>
  ),
};

export const HeaderOnly: Story = {
  render: () => (
    <Card style={{ width: 350 }}>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>You have 3 unread messages.</CardDescription>
      </CardHeader>
    </Card>
  ),
};

export const ContentOnly: Story = {
  render: () => (
    <Card style={{ width: 350 }}>
      <CardContent>
        <p>A simple content-only card layout.</p>
      </CardContent>
    </Card>
  ),
};

export const DarkMode: Story = {
  render: () => (
    <div data-theme="dark" style={{ background: "#070808", padding: 24 }}>
      <Card style={{ width: 350 }}>
        <CardHeader>
          <CardTitle>Dark Card</CardTitle>
          <CardDescription>This card adapts to dark mode via tokens.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content in dark mode.</p>
        </CardContent>
        <CardFooter>
          <button>Action</button>
        </CardFooter>
      </Card>
    </div>
  ),
};

export const Playground: Story = {
  render: () => (
    <Card style={{ width: 350 }}>
      <CardHeader>
        <CardTitle>Playground Card</CardTitle>
        <CardDescription>Customize via Storybook controls.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Playground content.</p>
      </CardContent>
    </Card>
  ),
};
