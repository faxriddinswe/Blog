import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { projects } from "@/content/projects";
import { ProjectCard } from "./project-card";

export function Projects() {
  const t = useTranslations("sections.projects");
  const featured = projects.filter((p) => p.featured).slice(0, 6);
  return (
    <section id="projects" aria-labelledby="projects-title" className="section-y">
      <div className="container-x">
        <SectionHeader
          index="03"
          label={t("label")}
          a={t("a")}
          o={t("o")}
          b={t("b")}
          id="projects-title"
          action={
            <Button href="/projects" internal variant="ghost" className="!min-h-11">
              {t("all")} <ArrowRight size={16} aria-hidden />
            </Button>
          }
        />
      </div>
      <div className="container-x">
        <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {featured.map((p, i) => (
            <Reveal
              as="li"
              key={p.slug}
              index={i}
              className="w-[84%] shrink-0 snap-start md:w-auto"
            >
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
