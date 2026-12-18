import { useTranslations } from "next-intl";
import { TechIcon } from "@/components/ui/tech-icon";

const items = [
  { name: "Next.js", icon: "nextjs" },
  { name: "React", icon: "react" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Node.js", icon: "nodejs" },
  { name: "Python", icon: "python" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "Telegram Bot API", icon: "telegram" },
  { name: "Tailwind CSS", icon: "tailwind" },
];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((it) => (
        <li
          key={it.name}
          className="font-display flex items-center gap-3 px-6 text-xl font-bold tracking-tight whitespace-nowrap md:text-2xl"
        >
          <TechIcon name={it.icon} size={22} />
          {it.name}
          <span aria-hidden className="text-g ml-6">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  const t = useTranslations("marquee");
  return (
    <section
      aria-label={t("label")}
      className="group border-line overflow-hidden border-y py-6"
    >
      <div
        className="flex w-max group-hover:[animation-play-state:paused]"
        style={{ animation: "marquee 38s linear infinite" }}
      >
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
