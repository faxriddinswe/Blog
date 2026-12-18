import {
  siClaude,
  siCss,
  siCursor,
  siDocker,
  siFastapi,
  siFramer,
  siGit,
  siGithubactions,
  siHtml5,
  siJavascript,
  siLangchain,
  siLinux,
  siN8n,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siTailwindcss,
  siTelegram,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";
import { lucideMap } from "./icon-map";

const brands: Record<string, SimpleIcon> = {
  claude: siClaude,
  css: siCss,
  cursor: siCursor,
  docker: siDocker,
  fastapi: siFastapi,
  framer: siFramer,
  git: siGit,
  githubactions: siGithubactions,
  html5: siHtml5,
  javascript: siJavascript,
  langchain: siLangchain,
  linux: siLinux,
  n8n: siN8n,
  nextjs: siNextdotjs,
  nginx: siNginx,
  nodejs: siNodedotjs,
  postgresql: siPostgresql,
  python: siPython,
  react: siReact,
  redis: siRedis,
  tailwind: siTailwindcss,
  telegram: siTelegram,
  typescript: siTypescript,
  vercel: siVercel,
};

// Brand colours that vanish on one of the themes use currentColor instead.
const MONO = new Set(["000000", "191919"]);

export function TechIcon({ name, size = 16 }: { name: string; size?: number }) {
  if (name.startsWith("lucide:")) {
    const Icon = lucideMap[name.slice(7)];
    return Icon ? <Icon size={size} aria-hidden className="text-mute" /> : null;
  }
  const icon = brands[name];
  if (!icon) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      fill={MONO.has(icon.hex) ? "currentColor" : `#${icon.hex}`}
      className="shrink-0"
    >
      <path d={icon.path} />
    </svg>
  );
}
