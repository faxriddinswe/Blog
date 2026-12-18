import { L } from "@/lib/i18n";
import type { z } from "zod";
import type { about as aboutSchema } from "./schema";

/** CONTENT_TODO: university name, languages, extra sentences and journey years. */
export const about: z.infer<typeof aboutSchema> = {
  paragraphs: [
    L(
      "Salom! Men Faxriddin — Toshkentda yashovchi Software Engineer va AI specialist. Backend tizimlar, Telegram botlar va AI agentlar ustida ishlayman, frontendda esa React va Next.js bilan zamonaviy interfeyslar quraman.",
      "Привет! Я Фахриддин — Software Engineer и AI-специалист из Ташкента. Работаю над backend-системами, Telegram-ботами и AI-агентами, а на фронтенде делаю современные интерфейсы на React и Next.js.",
      "Hi! I'm Fakhriddin — a Software Engineer and AI specialist based in Tashkent. I work on backend systems, Telegram bots and AI agents, and build modern interfaces with React and Next.js on the frontend.",
    ),
    L(
      "Hozir [universitet nomi]da 2-kursda o'qiyman. Bilganlarimni maqolalar va video darslar orqali ulashaman. [Qo'shimcha 1–2 gap]",
      "Сейчас учусь на 2 курсе в [название университета]. Делюсь знаниями через статьи и видеоуроки. [Ещё 1–2 предложения]",
      "I'm currently a second-year student at [university name]. I share what I learn through articles and video lessons. [1–2 more sentences]",
    ),
  ],
  facts: {
    location: L("Toshkent, UZ", "Ташкент, UZ", "Tashkent, UZ"),
    education: L(
      "[Universitet], 2-kurs",
      "[Университет], 2 курс",
      "[University], 2nd year",
    ),
    experience: L("2+ yil", "2+ года", "2+ years"),
    languages: L(
      "[O'zbek · Rus · Ingliz]",
      "[Узбекский · Русский · Английский]",
      "[Uzbek · Russian · English]",
    ),
  },
  journey: [
    {
      tone: "g",
      year: "[Yil]",
      text: L(
        "[Dasturlashni boshlagan payt]",
        "[Начало пути в программировании]",
        "[Started programming]",
      ),
    },
    {
      tone: "b",
      year: "[Yil]",
      text: L(
        "[Birinchi real loyiha]",
        "[Первый реальный проект]",
        "[First real project]",
      ),
    },
    {
      tone: "r",
      year: "[Yil]",
      text: L("[Muhim yutuq]", "[Важное достижение]", "[Key achievement]"),
    },
    {
      tone: "y",
      year: "2026",
      text: L(
        "AI agentlar va biznes tizimlariga ixtisoslashdim",
        "Специализируюсь на AI-агентах и бизнес-системах",
        "Specialised in AI agents and business systems",
      ),
    },
  ],
};
