import type React from "react";

export type ThemeOptions = "auto" | "light" | "dark";

export type ThemeContextValue = {
  theme: ThemeOptions;
  setTheme: React.Dispatch<React.SetStateAction<ThemeOptions>>;
};
