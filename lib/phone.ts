/** Formats input as "+998 90 123 45 67" (Uzbekistan). */
export function formatUzPhone(input: string): string {
  let d = input.replace(/\D/g, "");
  if (d.startsWith("998")) d = d.slice(3);
  d = d.slice(0, 9);
  const parts = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(
    Boolean,
  );
  return parts.length ? `+998 ${parts.join(" ")}` : "+998 ";
}

export function isValidUzPhone(value: string): boolean {
  return /^\+998\d{9}$/.test(value.replace(/[\s()-]/g, ""));
}
