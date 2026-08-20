import {
  siCss,
  siDocker,
  siGit,
  siHtml5,
  siJavascript,
  siNextdotjs,
  siPostgresql,
  siPython,
  siReact,
  siMongodb,
  siHuggingface,
  siFastapi,
  siPostman,
} from "simple-icons";

export type SkillIcon = {
  title: string;
  slug: string;
  path: string;
  hex: string;
};

// Custom icon for LangChain (not in simple-icons)
const langchainIcon: SkillIcon = {
  title: "LangChain",
  slug: "langchain",
  path: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  hex: "1C3C3C",
};

// Custom icon for Qdrant (not in simple-icons)
const qdrantIcon: SkillIcon = {
  title: "Qdrant",
  slug: "qdrant",
  path: "M12 2l10 5.5v11L12 24 2 18.5v-11L12 2zm0 2.2L4 9.1v9.8l8 4.9 8-4.9V9.1L12 4.2z",
  hex: "DC244C",
};

// 3×5 grid — consumed by the 3D keyboard (one keycap per icon) and, on mobile,
// by the flat list below for the static skills grid that replaces the
// hover-driven keyboard interaction. Taglines live in the i18n dictionary
// under `keyboard.taglines.<slug>`.
export const SKILLS_GRID: readonly (readonly SkillIcon[])[] = [
  [siPython, siJavascript, siHtml5, siCss, siReact],
  [siNextdotjs, siFastapi, siDocker, siGit, siPostman],
  [siPostgresql, siMongodb, qdrantIcon, siHuggingface, langchainIcon],
] as const;

export const SKILLS_FLAT: readonly SkillIcon[] = SKILLS_GRID.flat();
