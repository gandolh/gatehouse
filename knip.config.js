import preset from "./vendor/house-style/knip.json" with { type: "json" };

export default {
  ...preset,
  workspaces: {
    web: { entry: ["src/entry-server.tsx"] },
  },
};
