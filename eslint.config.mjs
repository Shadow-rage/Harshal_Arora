import config from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

const eslintConfig = [...config, ...typescript, { ignores: [".next/**", "next-env.d.ts", ".review/**"] }];
export default eslintConfig;