import { setRequestLocale } from "next-intl/server";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main className="container-x section-y">
      <h1 className="h1-display">
        faxriddin<span className="text-g">swe</span>
      </h1>
    </main>
  );
}
