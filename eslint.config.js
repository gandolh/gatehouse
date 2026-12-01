import { houseStyle } from "./vendor/house-style/eslint.config.js";

export default [
  ...houseStyle({
    root: import.meta.dirname,
    web: "web/src",
    tailwind: { css: "web/src/styles/index.css", order: true },
    server: "server/src",
    scripts: ["scripts", "web/scripts"],
    console: ["server/src/server.ts"],
    tests: ["**/*.test.{ts,tsx}", "server/src/testing/**"],
    ignores: ["data/**", "web/dist-ssr/**"],
  }),
];
