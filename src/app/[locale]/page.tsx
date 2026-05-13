import { getTranslations, setRequestLocale } from "next-intl/server";

interface HomePageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("home");

  return (
    <main className="bg-background text-foreground min-h-screen">
      <section className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center px-6 py-16">
        <div className="max-w-2xl space-y-6">
          <p className="text-muted-foreground text-sm font-medium">
            {t("eyebrow")}
          </p>
          <h1 className="text-4xl font-semibold tracking-normal sm:text-6xl">
            {t("title")}
          </h1>
          <p className="text-muted-foreground max-w-xl text-base leading-7 sm:text-lg">
            {t("description")}
          </p>
        </div>
      </section>
    </main>
  );
}
