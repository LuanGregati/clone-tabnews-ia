import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...nextVitals,
  {
    files: [
      "tests/**/*.{js,mjs,cjs,jsx,ts,tsx}",
      "**/*.test.{js,mjs,cjs,jsx,ts,tsx}",
    ],
    ...vitest.configs.recommended,
    rules: {
      ...vitest.configs.recommended.rules,
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          fn: "Mocks não são permitidos nos testes: use o servidor e o banco de verdade.",
          mock: "Mocks não são permitidos nos testes: use o servidor e o banco de verdade.",
          doMock:
            "Mocks não são permitidos nos testes: use o servidor e o banco de verdade.",
          spyOn:
            "Mocks não são permitidos nos testes: use o servidor e o banco de verdade.",
          mocked:
            "Mocks não são permitidos nos testes: use o servidor e o banco de verdade.",
          hoisted:
            "Mocks não são permitidos nos testes: use o servidor e o banco de verdade.",
          stubEnv:
            "Mocks não são permitidos nos testes: use o servidor e o banco de verdade.",
          stubGlobal:
            "Mocks não são permitidos nos testes: use o servidor e o banco de verdade.",
        },
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
