import {
  AppWindow,
  Bot,
  Brain,
  Building2,
  Code,
  Database,
  Globe,
  Layers,
  LayoutTemplate,
  Network,
  Send,
  Server,
  Sparkles,
  Terminal,
  Wand2,
  Webhook,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export const lucideMap: Record<string, LucideIcon> = {
  AppWindow,
  Bot,
  Brain,
  Building2,
  Code,
  Database,
  Globe,
  Layers,
  LayoutTemplate,
  Network,
  Send,
  Server,
  Sparkles,
  Terminal,
  Wand2,
  Webhook,
  Workflow,
};

export function NamedIcon({ name, size = 22 }: { name: string; size?: number }) {
  const Icon = lucideMap[name] ?? Code;
  return <Icon size={size} aria-hidden />;
}
