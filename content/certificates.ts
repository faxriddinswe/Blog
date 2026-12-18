import { L } from "@/lib/i18n";
import type { z } from "zod";
import type { certificate } from "./schema";

/** CONTENT_TODO: replace with real certificates (image 4:3, issuer, year, verifyUrl). */
export const certificates: z.infer<typeof certificate>[] = [1, 2, 3].map((n) => ({
  title: L(
    `[Sertifikat nomi ${n}]`,
    `[Название сертификата ${n}]`,
    `[Certificate name ${n}]`,
  ),
  issuer: "[Tashkilot]",
  year: "[Yil]",
  image: `/images/certificates/placeholder-${n}.png`,
}));
