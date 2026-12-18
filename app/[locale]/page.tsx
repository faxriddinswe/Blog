import { setRequestLocale } from "next-intl/server";
import { About } from "@/components/sections/about";
import { Articles } from "@/components/sections/articles";
import { Certificates } from "@/components/sections/certificates";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Lessons } from "@/components/sections/lessons";
import { Marquee } from "@/components/sections/marquee";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { Skills } from "@/components/sections/skills";
import { Testimonials } from "@/components/sections/testimonials";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Articles />
      <Lessons />
      <Certificates />
      <Testimonials />
      <Contact />
    </>
  );
}
