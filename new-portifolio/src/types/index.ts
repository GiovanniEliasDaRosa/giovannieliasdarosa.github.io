import type React from "react";

export type ThemeOptions = "auto" | "light" | "dark";

export type ThemeContextValue = {
  theme: ThemeOptions;
  setTheme: React.Dispatch<React.SetStateAction<ThemeOptions>>;
};

type collaboration = {
  collaborator: string;
  role: string;
  link: string;
};

export type Project = {
  tittle: string;
  description: string;
  tags: string[];
  type: string;
  image: {
    src: string;
    alt: string;
  };
  repository?: {
    link: string;
    firstCommitDate: string;
    lastCommitDate: string;
    commits: number;
  };
  deployment?: string | null;
  collaborations?: collaboration[];
  meta: {
    role: string;
    year: number;
  };
};
