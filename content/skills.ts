import { L } from "@/lib/i18n";
import { skillCategory } from "./schema";
import { z } from "zod";

// `icon` keys are resolved in components/ui/tech-icon.tsx (simple-icons or lucide fallback).
export const skills: z.infer<typeof skillCategory>[] = [
  {
    id: "languages",
    tone: "g",
    icon: "Code",
    wide: true,
    title: L("Dasturlash tillari", "Языки программирования", "Programming languages"),
    items: [
      { name: "Python", icon: "python" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css" },
      { name: "SQL", icon: "lucide:Database" },
    ],
  },
  {
    id: "frontend",
    tone: "b",
    icon: "AppWindow",
    title: L("Frontend", "Frontend", "Frontend"),
    items: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Framer Motion", icon: "framer" },
    ],
  },
  {
    id: "backend",
    tone: "r",
    icon: "Server",
    title: L("Backend", "Backend", "Backend"),
    items: [
      { name: "Node.js", icon: "nodejs" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "REST API", icon: "lucide:Network" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Redis", icon: "redis" },
    ],
  },
  {
    id: "devops",
    tone: "y",
    icon: "Terminal",
    title: L("DevOps", "DevOps", "DevOps"),
    items: [
      { name: "Docker", icon: "docker" },
      { name: "Git", icon: "git" },
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "Linux", icon: "linux" },
      { name: "Nginx", icon: "nginx" },
      { name: "Vercel", icon: "vercel" },
    ],
  },
  {
    id: "ai",
    tone: "g",
    icon: "Brain",
    wide: true,
    title: L("AI vositalar", "AI-инструменты", "AI tools"),
    items: [
      { name: "OpenAI API", icon: "lucide:Sparkles" },
      { name: "Claude API", icon: "claude" },
      { name: "LangChain", icon: "langchain" },
      { name: "RAG", icon: "lucide:Layers" },
      { name: "Vector DB", icon: "lucide:Database" },
      { name: "Prompt engineering", icon: "lucide:Wand2" },
      { name: "Cursor", icon: "cursor" },
    ],
  },
  {
    id: "bots",
    tone: "b",
    icon: "Bot",
    title: L("Botlar va avtomatlashtirish", "Боты и автоматизация", "Bots & automation"),
    items: [
      { name: "Telegram Bot API", icon: "telegram" },
      { name: "aiogram", icon: "lucide:Bot" },
      { name: "n8n", icon: "n8n" },
      { name: "Webhooks", icon: "lucide:Webhook" },
    ],
  },
];
