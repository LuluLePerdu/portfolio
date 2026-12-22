import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Icons";
import { ProjectImage } from "@/components/work";
import { getDictionary } from "@/content/dictionary";
import { getProject, projects } from "@/content/projects";
import { type Locale, locales } from "@/lib/i18n";

type Params = Promise<{ lang: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const locale = lang as Locale;
  return {
    title: project.title,
    description: project.summary[locale],
    alternates: {
      canonical: `/${lang}/work/${slug}/`,
      languages: { "fr-CA": `/fr/work/${slug}/`, "en-CA": `/en/work/${slug}/`, "x-default": `/fr/work/${slug}/` },
    },
  };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { lang, slug } = await params;
  const locale = lang as Locale;
  const project = getProject(slug);
  if (!project) notFound();

  const t = getDictionary(locale).work;
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <article>
      <header className="p-head wrap">
        <Link href={`/${locale}/#projets`} className="back">
          <Arrow dir="left" /> {t.back}
        </Link>
        <h1>{project.title}</h1>
        <p className="p-head__summary">{project.summary[locale]}</p>
        {(project.source || project.live) && (
          <p className="p-head__links">
            {project.live && (
              <a className="btn btn--solid" href={project.live} target="_blank" rel="noopener noreferrer">
                {t.live} <Arrow dir="out" />
              </a>
            )}
            {project.source && (
              <a className="btn" href={project.source} target="_blank" rel="noopener noreferrer">
                {t.source} <Arrow dir="out" />
              </a>
            )}
          </p>
        )}
      </header>

      <div className="wrap">
        <ProjectImage slug={project.slug} locale={locale} captioned />
      </div>

      <div className="wrap p-body">
        <div className="p-story">
          <section>
            <h2>{t.context}</h2>
            <p>{project.context[locale]}</p>
          </section>
          <section>
            <h2>{t.approach}</h2>
            <ul>
              {project.approach.map((step) => (
                <li key={step.en.slice(0, 24)}>{step[locale]}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2>{t.outcome}</h2>
            <p>{project.outcome[locale]}</p>
          </section>
        </div>
        <dl className="p-facts">
          <div>
            <dt>{t.role}</dt>
            <dd>{project.role[locale]}</dd>
          </div>
          <div>
            <dt>{t.team}</dt>
            <dd>{project.team[locale]}</dd>
          </div>
          <div>
            <dt>{t.duration}</dt>
            <dd>
              {project.duration[locale]}
              {project.status === "done" && `, ${project.year}`}
            </dd>
          </div>
          <div>
            <dt>{t.stack}</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
        </dl>
      </div>

      <Link href={`/${locale}/work/${next.slug}/`} className="p-next">
        <span className="wrap">
          <span>{t.next}</span>
          <b>
            {next.title} <Arrow />
          </b>
        </span>
      </Link>
    </article>
  );
}
