import type { Preview, Decorator } from "@storybook/react";
import "../src/styles/global.css";

const withTheme: Decorator = (Story, context) => {
  const theme = context.globals.theme || "light";
  document.documentElement.setAttribute("data-theme", theme);
  return Story();
};

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Global theme for components",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
          { value: "light", icon: "sun", title: "Light" },
          { value: "dark", icon: "moon", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "light",
  },
  decorators: [withTheme],
};

export default preview;
