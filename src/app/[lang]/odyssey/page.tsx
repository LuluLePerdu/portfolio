import type { Metadata } from "next";
import Link from "next/link";
import { Camino } from "@/components/Camino";
import { Arrow } from "@/components/Icons";
import { Photo } from "@/components/Photo";
import { getDictionary } from "@/content/dictionary";
import { camino, stories } from "@/content/odyssey";
import type { Locale } from "@/lib/i18n";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(lang as Locale).odyssey;
  return {
    title: t.title,
    description: t.intro,
    alternates: {
      canonical: `/${lang}/odyssey/`,
      languages: { "fr-CA": "/fr/odyssey/", "en-CA": "/en/odyssey/", "x-default": "/fr/odyssey/" },
    },
  };
}

export default async function OdysseyIndex({ params }: { params: Params }) {
  const locale = (await params).lang as Locale;
  const t = getDictionary(locale).odyssey;

  return (
    <>
      <header className="p-head wrap">
        <h1>{t.title}</h1>
        <p className="p-head__summary">{t.intro}</p>
      </header>
      <div className="wrap stories">
        {stories.map((story) => (
          <Link key={story.slug} href={`/${locale}/odyssey/${story.slug}/`} className="story">
            <Photo photo={story.cover} locale={locale} sizes="(max-width: 900px) 100vw, 60vw" priority />
            <div>
              <h2>{story.title}</h2>
              <p>
                {story.place[locale]}, {story.year}
              </p>
              <p>{story.summary[locale]}</p>
              <span className="more">
                {t.open} <Arrow />
              </span>
            </div>
          </Link>
        ))}
        <article className="story">
          <Camino />
          <div>
            <h2>{camino.title[locale]}</h2>
            <p>{camino.when[locale]}</p>
            <p>{camino.text[locale]}</p>
          </div>
        </article>
      </div>
    </>
  );
}
