import { defineConfig } from "vite-plus";

// Repo-wide format and lint rules. Each package keeps its own build and test config.
export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  lint: {
    plugins: ["typescript", "unicorn", "oxc", "react"],
    rules: {
      "react/rules-of-hooks": "error",
      "react/exhaustive-deps": "error",
    },
  },
  run: {
    cache: true,
  },
});
