import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // the ported theme markup uses plain <img> and full-page <a> navigation on
      // purpose: the legacy jQuery theme scripts initialise once per page load
      "@next/next/no-img-element": "off",
      "@next/next/no-html-link-for-pages": "off",
    },
  },
  {
    // marketing copy ported verbatim from the PHP templates is full of apostrophes and quotes
    files: ["src/app/**/*.tsx", "src/components/layout/*.tsx"],
    rules: { "react/no-unescaped-entities": "off" },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "public/**", "coverage/**"]),
]);

export default eslintConfig;
