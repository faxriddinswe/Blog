import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { ProjectsExplorer } from "@/components/sections/projects-explorer";
import { projects } from "@/content/projects";
import { Link } from "@/i18n/navigation";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "sections.projects" });
  return pageMetadata(locale, "/projects", t("pageTitle"), t("pageSub"));
}

export default async function ProjectsPage({ params }: PageProps<"/[locale]/projects">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("sections.projects");
  return (
    <div className="container-x py-12 md:py-20">
      <Link
        href="/"
        className="text-mute hover:text-g mb-8 inline-flex min-h-11 items-center gap-2 text-sm"
      >
        <ArrowLeft size={16} aria-hidden /> {t("back")}
      </Link>
      <p className="label-mono mb-5">
        03 {"//"} {t("label")}
      </p>
      <h1 className="h2-display">{t("pageTitle")}</h1>
      <p className="text-mute mt-5 mb-12 max-w-2xl text-base md:text-lg">
        {t("pageSub")}
      </p>
      <ProjectsExplorer items={projects} />
    </div>
  );
}
