"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "motion/react";
import { Loader2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { NEEDS, contactSchema, type ContactInput } from "@/lib/contact-schema";
import { formatUzPhone } from "@/lib/phone";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error" | "rate";

const field =
  "min-h-12 w-full rounded-2xl border border-line bg-bg px-4 text-base text-fg placeholder:text-mute/70 transition-colors focus:border-g focus:outline-none aria-[invalid=true]:border-r";

export function ContactForm() {
  const t = useTranslations("sections.contact");
  const locale = useLocale();
  const [status, setStatus] = useState<Status>("idle");

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", phone: "", message: "", website: "" },
  });

  const err = (key?: string) => (key ? t(key as "errName") : undefined);

  async function onSubmit(values: ContactInput) {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale }),
      });
      if (res.status === 429) return setStatus("rate");
      if (!res.ok) return setStatus("error");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        data-testid="contact-success"
        className="border-g/40 bg-card flex min-h-[420px] flex-col items-center justify-center rounded-[24px] border p-8 text-center"
      >
        <svg
          viewBox="0 0 52 52"
          width="76"
          height="76"
          aria-hidden
          className="text-g mb-6"
        >
          <motion.circle
            cx="26"
            cy="26"
            r="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6 }}
          />
          <motion.path
            d="M15 27l8 8 14-16"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4, delay: 0.5 }}
          />
        </svg>
        <p className="font-display text-3xl font-bold tracking-tight">
          {t("successTitle")}
        </p>
        <p className="text-mute mt-3">{t("successText")}</p>
        <Button variant="ghost" className="mt-8" onClick={() => setStatus("idle")}>
          {t("again")}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border-line bg-card space-y-5 rounded-[24px] border p-6 md:p-8"
    >
      {/* Honeypot */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>

      <div>
        <label htmlFor="cf-name" className="mb-2 block text-sm font-semibold">
          {t("name")} <span className="text-g">*</span>
        </label>
        <input
          id="cf-name"
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "cf-name-err" : undefined}
          className={field}
          {...register("name")}
        />
        {errors.name && (
          <p id="cf-name-err" role="alert" className="text-r mt-1.5 text-sm">
            {err(errors.name.message)}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="cf-phone" className="mb-2 block text-sm font-semibold">
          {t("phone")} <span className="text-g">*</span>
        </label>
        <Controller
          control={control}
          name="phone"
          render={({ field: f }) => (
            <input
              id="cf-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+998 90 123 45 67"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "cf-phone-err" : undefined}
              className={field}
              value={f.value}
              onFocus={() => !f.value && f.onChange("+998 ")}
              onChange={(e) => f.onChange(formatUzPhone(e.target.value))}
              onBlur={() => {
                if (f.value === "+998 ") f.onChange("");
                f.onBlur();
              }}
              ref={f.ref}
            />
          )}
        />
        {errors.phone && (
          <p id="cf-phone-err" role="alert" className="text-r mt-1.5 text-sm">
            {err(errors.phone.message)}
          </p>
        )}
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold">{t("need")}</legend>
        <Controller
          control={control}
          name="need"
          render={({ field: f }) => (
            <div className="flex flex-wrap gap-2">
              {NEEDS.map((n) => {
                const on = f.value === n;
                return (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={on}
                    onClick={() => f.onChange(on ? undefined : n)}
                    className={cn(
                      "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors",
                      on ? "border-g bg-g text-onG" : "border-line hover:border-g",
                    )}
                  >
                    {t(`s_${n}`)}
                  </button>
                );
              })}
            </div>
          )}
        />
      </fieldset>

      <div>
        <label htmlFor="cf-msg" className="mb-2 block text-sm font-semibold">
          {t("details")}
        </label>
        <textarea
          id="cf-msg"
          rows={5}
          aria-invalid={!!errors.message}
          className={cn(field, "resize-y py-3")}
          {...register("message")}
        />
        {errors.message && (
          <p role="alert" className="text-r mt-1.5 text-sm">
            {err(errors.message.message)}
          </p>
        )}
      </div>

      <Button type="submit" disabled={status === "loading"} className="w-full">
        {status === "loading" ? (
          <>
            <Loader2 size={18} className="animate-spin" aria-hidden /> {t("sending")}
          </>
        ) : (
          t("submit")
        )}
      </Button>

      <div aria-live="polite">
        {(status === "error" || status === "rate") && (
          <p role="alert" data-testid="contact-error" className="text-r text-sm">
            {status === "rate" ? t("errorRate") : t("errorGeneric")}
          </p>
        )}
      </div>
      <p className="text-mute text-center text-[13px]">{t("note")}</p>
    </form>
  );
}
