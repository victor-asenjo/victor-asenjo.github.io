// The kinds of project. Add one here and it becomes a valid `kind` and a filter on /work/.
export const KINDS = {
  app: { one: "App", many: "Apps", schema: "MobileApplication", category: "UtilitiesApplication" },
  game: { one: "Game", many: "Games", schema: "MobileApplication", category: "GameApplication" },
  web: { one: "Web tool", many: "Web tools", schema: "WebApplication", category: "UtilitiesApplication" },
  platform: { one: "Platform", many: "Platforms", schema: "WebApplication", category: "BusinessApplication" },
  desktop: { one: "Desktop app", many: "Desktop", schema: "SoftwareApplication", category: "DesktopEnhancementApplication" },
};
