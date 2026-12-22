import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Icons";
import { Photo } from "@/components/Photo";
import { PhotoViewer } from "@/components/PhotoViewer";
import { getDictionary } from "@/content/dictionary";
import { getStory, largest, photoInfo, stories } from "@/content/odyssey";
import { type Locale, locales } from "@/lib/i18n";

type Params = Promise<{ lang: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => stories.map((s) => ({ lang, slug: s.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const story = getStory(slug);
  if (!story) return {};
  const locale = lang as Locale;
  return {
    title: `${story.title} — ${story.place[locale]}`,
    description: story.summary[locale],
    alternates: {
      canonical: `/${lang}/odyssey/${slug}/`,
      languages: { "fr-CA": `/fr/odyssey/${slug}/`, "en-CA": `/en/odyssey/${slug}/`, "x-default": `/fr/odyssey/${slug}/` },
    },
  };
}

export default async function StoryPage({ params }: { params: Params }) {
  const { lang, slug } = await params;
  const locale = lang as Locale;
  const story = getStory(slug);
  if (!story) notFound();

  const { odyssey: t, viewer } = getDictionary(locale);
  const index = stories.indexOf(story);
  const next = stories.length > 1 ? stories[(index + 1) % stories.length] : null;
  const photos = story.chapters.flatMap((c) => c.rows.flat());

  return (
    <>
      <section className="hero hero--story" aria-labelledby="o-title">
        <Photo photo={story.hero} locale={locale} sizes="100vw" className="hero__photo" priority />
        <div className="wrap hero__text">
          <Link href={`/${locale}/odyssey/`} className="back">
            <Arrow dir="left" /> {t.back}
          </Link>
          <h1 id="o-title">{story.title}</h1>
          <p>
            {story.place[locale]}, {story.year}
          </p>
        </div>
      </section>

      <div className="wrap o-intro">
        <p>{story.summary[locale]}</p>
        <dl>
          {story.stats.map(([k, v]) => (
            <div key={k.en}>
              <dt>{k[locale]}</dt>
              <dd>{v[locale]}</dd>
            </div>
          ))}
        </dl>
      </div>

      {story.chapters.map((chapter, c) => (
        <section key={chapter.title.en} className="wrap chapter" aria-labelledby={`ch-${c}`}>
          <header>
            <h2 id={`ch-${c}`}>{chapter.title[locale]}</h2>
            <p>{chapter.text[locale]}</p>
          </header>
          {chapter.rows.map((row, r) => {
            const total = row.reduce((sum, photo) => sum + photoInfo(photo).w / photoInfo(photo).h, 0);
            return (
              <div key={r} className="gallery">
                {row.map((photo) => {
                  const ratio = photoInfo(photo).w / photoInfo(photo).h;
                  // Share of the row this photo takes, so the browser picks a sharp enough variant.
                  const share = Math.max(Math.round((ratio / total) * 100), 20);
                  return (
                    <figure key={photo.id} style={{ "--r": ratio.toFixed(3) } as React.CSSProperties}>
                      <a href={largest(photo)} data-photo={photos.indexOf(photo)}>
                        <Photo photo={photo} locale={locale} natural sizes={`(max-width: 640px) 100vw, ${share}vw`} />
                      </a>
                      <figcaption>{photo.caption[locale]}</figcaption>
                    </figure>
                  );
                })}
              </div>
            );
          })}
        </section>
      ))}

      <div className="wrap o-foot">
        <Link href={`/${locale}/odyssey/`} className="btn">
          <Arrow dir="left" /> {t.back}
        </Link>
        {next && (
          <Link href={`/${locale}/odyssey/${next.slug}/`} className="btn">
            {next.title} <Arrow />
          </Link>
        )}
      </div>
      <PhotoViewer photos={photos} locale={locale} t={viewer} />
    </>
  );
}
