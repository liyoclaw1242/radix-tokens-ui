import type { Meta, StoryObj } from "@storybook/react";
import { Alert } from "./alert";

const meta: Meta<typeof Alert> = {
  title: "Components/Alert",
  component: Alert,
  argTypes: {
    color: { control: "select", options: ["info", "success", "warning", "error"] },
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

const InfoIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4M12 8h.01" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <path d="M22 4L12 14.01l-3-3" />
  </svg>
);

const WarningIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    <path d="M12 9v4M12 17h.01" />
  </svg>
);

const ErrorIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <path d="M15 9l-6 6M9 9l6 6" />
  </svg>
);

export const Default: Story = {
  render: () => (
    <Alert color="info" icon={<InfoIcon />} title="Information" description="This is an informational alert." />
  ),
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 480 }}>
      <Alert color="info" icon={<InfoIcon />} title="Info" description="Informational message." />
      <Alert color="success" icon={<CheckIcon />} title="Success" description="Operation completed." />
      <Alert color="warning" icon={<WarningIcon />} title="Warning" description="Proceed with caution." />
      <Alert color="error" icon={<ErrorIcon />} title="Error" description="Something went wrong." />
    </div>
  ),
};

export const WithClose: Story = {
  render: () => (
    <Alert
      color="success"
      icon={<CheckIcon />}
      title="Saved"
      description="Your changes have been saved."
      onClose={() => alert("Closed!")}
    />
  ),
};

export const TitleOnly: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 480 }}>
      <Alert color="info" icon={<InfoIcon />} title="Info alert without description" />
      <Alert color="error" icon={<ErrorIcon />} title="Error alert without description" />
    </div>
  ),
};

export const DarkMode: Story = {
  render: () => (
    <div data-theme="dark" style={{ background: "#070808", padding: 24 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 480 }}>
        <Alert color="info" icon={<InfoIcon />} title="Info" description="Dark mode info." />
        <Alert color="success" icon={<CheckIcon />} title="Success" description="Dark mode success." />
        <Alert color="warning" icon={<WarningIcon />} title="Warning" description="Dark mode warning." />
        <Alert color="error" icon={<ErrorIcon />} title="Error" description="Dark mode error." />
      </div>
    </div>
  ),
};

export const Playground: Story = {
  args: {
    color: "info",
    title: "Playground Alert",
    description: "This is a playground alert.",
  },
};
