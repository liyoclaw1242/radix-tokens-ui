import { defineConfig, type UserConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import { resolve } from "path";

// Library-only build config — excluded when Storybook builds via viteFinal
const libBuildConfig: UserConfig["build"] = {
  lib: {
    entry: resolve(__dirname, "src/index.ts"),
    formats: ["es"],
    fileName: "index",
  },
  rollupOptions: {
    external: (id: string) =>
      /^(react|react-dom|react\/jsx-runtime|@radix-ui|class-variance-authority)/.test(id),
  },
};

export default defineConfig({
  plugins: [
    react(),
    dts({ include: ["src"], exclude: ["**/*.stories.tsx"] }),
  ],
  css: {
    modules: {
      generateScopedName: "[name]_[local]",
      localsConvention: "camelCase",
    },
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },
  build: {
    ...libBuildConfig,
    cssCodeSplit: false,
  },
});
