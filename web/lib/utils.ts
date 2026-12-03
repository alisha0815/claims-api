import { createCn } from "cn/config";

// Register custom @theme tokens from app/globals.css so cn() merges them
// correctly (e.g. text-stat isn't mistaken for a colour).
// Keep in sync with every --text-*, --spacing-*, --container-* and --shadow-* token.
export const cn = createCn({
  extend: {
    theme: {
      text: [
        "display-xl",
        "display-lg",
        "display-md",
        "stat",
        "heading-lg",
        "heading-md",
        "body-lg",
        "body-md",
        "body-strong",
        "label",
        "caption",
        "mono-data",
        "label-mono",
        "pill",
      ],
      spacing: ["page-x", "page-y", "section"],
      container: ["page"],
      shadow: ["card", "segment"],
    },
  },
});
