import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { MDXContent } from "mdx/types";

import { docsComponents } from "@/components/docs";
import { routing } from "@/i18n/routing";
import { source } from "@/lib/source";

interface CompiledDocData {
  body: MDXContent;
}

interface DocsPageProps {
  params: Promise<{
    locale: string;
    slug?: string[];
  }>;
}

export function generateStaticParams() {
  return source.generateParams("slug", "locale");
}

export async function generateMetadata({
  params,
}: DocsPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = source.getPage(slug, locale);

  if (!page) return {};

  return {
    title: page.data.title,
    description: page.data.description,
  };
}

export default async function DocsPage({ params }: DocsPageProps) {
  const { locale, slug } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  const page = source.getPage(slug, locale);

  if (!page) notFound();

  const MdxContent = (page.data as typeof page.data & CompiledDocData).body;

  return (
    <article className="prose prose-neutral dark:prose-invert max-w-none">
      <header className="border-border mb-10 space-y-3 border-b pb-8">
        <h1 className="text-4xl font-semibold tracking-normal">
          {page.data.title}
        </h1>
        {page.data.description ? (
          <p className="text-muted-foreground text-lg">
            {page.data.description}
          </p>
        ) : null}
      </header>
      <MdxContent components={docsComponents} />
    </article>
  );
}
