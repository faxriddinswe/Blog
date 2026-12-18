import { L } from "@/lib/i18n";
import type { z } from "zod";
import type { service } from "./schema";

export const services: z.infer<typeof service>[] = [
  {
    id: "landing",
    tone: "g",
    icon: "LayoutTemplate",
    title: L("Landing page", "Лендинги", "Landing pages"),
    description: L(
      "Tez yuklanadigan, mijozni so'rovga olib keladigan bir sahifali saytlar.",
      "Быстрые одностраничные сайты, которые приводят клиентов к заявке.",
      "Fast one-page sites designed to turn visitors into enquiries.",
    ),
  },
  {
    id: "websites",
    tone: "b",
    icon: "Globe",
    title: L("Veb-saytlar", "Веб-сайты", "Websites"),
    description: L(
      "Korporativ saytlar, portfoliolar va bloglar — SEO va mobil moslashuv bilan.",
      "Корпоративные сайты, портфолио и блоги — с SEO и адаптацией под мобильные.",
      "Company sites, portfolios and blogs — SEO-ready and fully responsive.",
    ),
  },
  {
    id: "systems",
    tone: "r",
    icon: "Building2",
    title: L("Biznes tizimlar", "Бизнес-системы", "Business systems"),
    description: L(
      "CRM, admin panel va ichki tizimlar: jarayonlaringizni bir joyga yig'adi.",
      "CRM, админ-панели и внутренние системы: соберут ваши процессы в одном месте.",
      "CRMs, admin panels and internal tools that bring your processes together.",
    ),
  },
  {
    id: "bots",
    tone: "y",
    icon: "Send",
    title: L("Telegram botlar", "Telegram-боты", "Telegram bots"),
    description: L(
      "Buyurtma, to'lov, xabarnoma va mijozlar bilan aloqa uchun botlar.",
      "Боты для заказов, оплаты, уведомлений и общения с клиентами.",
      "Bots for orders, payments, notifications and customer communication.",
    ),
  },
  {
    id: "ai",
    tone: "g",
    icon: "Brain",
    title: L("AI agentlar", "AI-агенты", "AI agents"),
    description: L(
      "Sizning ma'lumotlaringiz asosida javob beradigan va vazifa bajaradigan agentlar.",
      "Агенты, которые отвечают и выполняют задачи на основе ваших данных.",
      "Agents that answer questions and complete tasks using your own data.",
    ),
  },
  {
    id: "automation",
    tone: "b",
    icon: "Workflow",
    title: L("Avtomatlashtirish", "Автоматизация", "Automation"),
    description: L(
      "Takrorlanuvchi ishlarni integratsiyalar va skriptlar bilan avtomatlashtiraman.",
      "Автоматизирую рутину с помощью интеграций и скриптов.",
      "I automate repetitive work with integrations and scripts.",
    ),
  },
];
