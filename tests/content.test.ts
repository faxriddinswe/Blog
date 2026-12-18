import { describe, expect, it } from "vitest";
import { z } from "zod";
import { about } from "@/content/about";
import { articles } from "@/content/articles";
import { certificates } from "@/content/certificates";
import { lessons } from "@/content/lessons";
import { projects } from "@/content/projects";
import * as s from "@/content/schema";
import { services } from "@/content/services";
import { skills } from "@/content/skills";
import { testimonials } from "@/content/testimonials";
import uz from "@/messages/uz.json";
import ru from "@/messages/ru.json";
import en from "@/messages/en.json";

describe("content schemas", () => {
  it("validates every content collection", () => {
    expect(() => z.array(s.skillCategory).length(6).parse(skills)).not.toThrow();
    expect(() => z.array(s.project).min(1).parse(projects)).not.toThrow();
    expect(() => z.array(s.service).length(6).parse(services)).not.toThrow();
    expect(() => z.array(s.article).parse(articles)).not.toThrow();
    expect(() => z.array(s.lesson).length(2).parse(lessons)).not.toThrow();
    expect(() => z.array(s.certificate).parse(certificates)).not.toThrow();
    expect(() => z.array(s.testimonial).length(2).parse(testimonials)).not.toThrow();
    expect(() => s.about.parse(about)).not.toThrow();
  });

  it("keeps 3–6 featured projects once content is complete (≥1 for now)", () => {
    expect(projects.filter((p) => p.featured).length).toBeGreaterThan(0);
  });

  it("has unique project slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

function keys(o: object, prefix = ""): string[] {
  return Object.entries(o).flatMap(([k, v]) =>
    typeof v === "object" && v !== null ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`],
  );
}

describe("message files", () => {
  it("have identical keys in uz, ru and en", () => {
    expect(keys(ru).sort()).toEqual(keys(uz).sort());
    expect(keys(en).sort()).toEqual(keys(uz).sort());
  });
});
