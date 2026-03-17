import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-essentials"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  async viteFinal(config) {
    // Strip library build config so Storybook can resolve its own imports
    if (config.build) {
      delete (config.build as any).lib;
      if (config.build.rollupOptions) {
        delete config.build.rollupOptions.external;
      }
    }
    // Remove vite-plugin-dts (not needed for Storybook, and it logs warnings)
    if (config.plugins) {
      config.plugins = (config.plugins as any[]).filter(
        (p: any) => p && (Array.isArray(p) ? true : p.name !== "vite:dts")
      );
    }
    return config;
  },
};

export default config;
