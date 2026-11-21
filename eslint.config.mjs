/**
 * Config de ESLint en formato "flat config" (el nuevo de ESLint 9+).
 * eslint-config-next 16 ya exporta arrays listos para usar, asi que
 * no hace falta FlatCompat ni el viejo .eslintrc.
 */
import coreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  {
    ignores: [".next/**", "node_modules/**", "next-env.d.ts"],
  },
  ...coreWebVitals,
  ...nextTypescript,
];

export default eslintConfig;
