import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "Identifier[name='useEffect']",
          message:
            "Do not call useEffect directly. Follow .agents/skills/no-use-effect/SKILL.md: derive state inline, act in event handlers, or use useMountEffect (@/lib/use-mount-effect) for one-time external sync.",
        },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "nodejs-learning/**",
  ]),
]);

export default eslintConfig;
