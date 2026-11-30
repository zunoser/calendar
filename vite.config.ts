// vp migrate: merged .oxlintrc.json (98ab9a629c8181c0ebd55cc1c26c513d).
import { configDefaults, defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  test: {
    exclude: [...configDefaults.exclude, ".direnv/**", "**/*.integration.test.ts"],
  },
  fmt: {
    ignorePatterns: ["README.md", ".direnv/**", "ics/**", "**/graphql-env.d.ts"],
    printWidth: 120,
  },
  lint: {
    categories: {
      correctness: "error",
      suspicious: "warn",
    },
    rules: {
      "no-underscore-dangle": [
        "warn",
        {
          allow: ["__typename"],
        },
      ],
      "vite-plus/prefer-vite-plus-imports": "error",
    },
    ignorePatterns: ["node_modules", ".direnv", "ics", "**/graphql-env.d.ts"],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    jsPlugins: [
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin",
      },
    ],
  },
});
