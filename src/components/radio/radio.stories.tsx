import type { Meta, StoryObj } from "@storybook/react";
import { RadioGroup, RadioGroupItem } from "./radio";

const meta: Meta<typeof RadioGroup> = {
  title: "Components/Radio",
  component: RadioGroup,
};

export default meta;
type Story = StoryObj<typeof RadioGroup>;

export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="option1">
      <RadioGroupItem value="option1" label="Option 1" />
      <RadioGroupItem value="option2" label="Option 2" />
      <RadioGroupItem value="option3" label="Option 3" />
    </RadioGroup>
  ),
};

export const States: Story = {
  render: () => (
    <RadioGroup defaultValue="enabled">
      <RadioGroupItem value="enabled" label="Enabled" />
      <RadioGroupItem value="disabled" label="Disabled" disabled />
    </RadioGroup>
  ),
};

export const Playground: Story = {
  render: () => (
    <RadioGroup defaultValue="a">
      <RadioGroupItem value="a" label="Choice A" />
      <RadioGroupItem value="b" label="Choice B" />
      <RadioGroupItem value="c" label="Choice C" />
    </RadioGroup>
  ),
};
