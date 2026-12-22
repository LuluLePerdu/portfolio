import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Arrow } from "@/components/Icons";
import { Photo } from "@/components/Photo";
import { ProjectImage } from "@/components/work";
import { getDictionary } from "@/content/dictionary";
import { heroPhoto, me, stories, stripPhotos } from "@/content/odyssey";
import { education, jobs, languages, links, skills } from "@/content/path";
import { projects } from "@/content/projects";
import { type Locale } from "@/lib/i18n";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const locale = (await params).lang as Locale;
  const t = getDictionary(locale);
  const story = stories[0];

  return (
    <>
      <section className="hero hero--home" aria-labelledby="hero-name">
        <Photo photo={heroPhoto} locale={locale} sizes="100vw" className="hero__photo" priority />
        <div className="wrap hero__center">
          <h1 id="hero-name">
            <span>Ludwig-Emmanuel</span> <span>Dufour</span>
          </h1>
          <ul className="hero__role">
            {t.hero.role.map((part) => (
              <li key={part}>{part}</li>
            ))}
          </ul>
        </div>
        <div className="wrap hero__foot">
          <a href="#projets" className="more">
            {t.hero.work} <Arrow dir="down" />
          </a>
          <a href="/cv-ludwig-emmanuel-dufour.pdf" className="more" target="_blank" rel="noopener">
            {t.hero.cv} <Arrow dir="out" />
          </a>
        </div>
      </section>

      <section id="profil" className="section section--about" aria-label={t.nav.about}>
        <div className="wrap about">
          <Photo
            photo={{ ...me.portrait, caption: { fr: t.about.portraitAlt, en: t.about.portraitAlt } }}
            locale={locale}
            sizes="(max-width: 900px) 100vw, 40vw"
            className="about__portrait"
          />
          <div className="about__text">
            <p className="about__hello">{t.about.greeting}</p>
            <h2>{t.about.lead}</h2>
            {t.about.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="projets" className="section" aria-labelledby="work-title">
        <div className="wrap">
          <header className="section__head">
            <h2 id="work-title">{t.work.label}</h2>
            <p>{t.work.intro}</p>
          </header>
          <div className="projects">
            {projects.map((project) => (
              <article key={project.slug} className={`project project--${project.slug}`}>
                <div className="project__text">
                  <h3>{project.title}</h3>
                  <p>{project.summary[locale]}</p>
                  <Link
                    href={`/${locale}/work/${project.slug}/`}
                    className="more"
                    aria-label={`${t.work.open}, ${project.title}`}
                  >
                    {t.work.open} <Arrow />
                  </Link>
                </div>
                <ProjectImage slug={project.slug} locale={locale} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <figure className="band">
        <Photo photo={me.ridge} locale={locale} sizes="100vw" />
        <figcaption className="wrap">
          <blockquote>{t.about.band}</blockquote>
          <p>
            <span lang="la">{t.about.bandLatin}</span>
            <br />
            {t.about.bandSource}
          </p>
        </figcaption>
      </figure>

      <section id="parcours" className="section section--forest" aria-labelledby="path-title">
        <div className="wrap">
          <header className="section__head">
            <h2 id="path-title">{t.path.label}</h2>
          </header>
          <ol className="jobs">
            {jobs.map((job) => (
              <li key={job.org} className="job">
                <p className="job__period">{job.period[locale]}</p>
                <div>
                  <h3>{job.org}</h3>
                  <p>{job.role[locale]}</p>
                  <p>{job.place}</p>
                </div>
                <div className="job__what">
                  <ul>
                    {job.points.map((point) => (
                      <li key={point.en.slice(0, 24)}>{point[locale]}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <div className="path">
            <section>
              <h3>{t.path.skills}</h3>
              <dl className="skills">
                {skills.map((s) => (
                  <div key={s.group.en}>
                    <dt>{s.group[locale]}</dt>
                    <dd>{s.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <div className="path__side">
              <section>
                <h3>{t.path.education}</h3>
                <ul className="facts">
                  {education.map((e) => (
                    <li key={e.school}>
                      <b>{e.title[locale]}</b>
                      <span>{e.school}</span>
                      <span>{e.period[locale]}</span>
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h3>{t.path.languages}</h3>
                <ul className="facts">
                  {languages.map((l) => (
                    <li key={l.name.en}>
                      <b>{l.name[locale]}</b>
                      <span>{l.level[locale]}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </section>

      <section className="section teaser" aria-labelledby="odyssey-title">
        <div className="wrap teaser__text">
          <h2 id="odyssey-title">{t.odyssey.title}</h2>
          <div>
            <p>{t.odyssey.intro}</p>
            <Link href={`/${locale}/odyssey/${story.slug}/`} className="more">
              {story.title}, {story.place[locale]} <Arrow />
            </Link>
          </div>
        </div>
        <Link href={`/${locale}/odyssey/${story.slug}/`} className="strip" tabIndex={-1} aria-hidden="true">
          {stripPhotos.map((photo) => (
            <Photo key={photo.id} photo={photo} locale={locale} natural sizes="(max-width: 700px) 70vw, 40vw" />
          ))}
        </Link>
      </section>

      <section id="contact" className="section" aria-labelledby="contact-title">
        <div className="wrap contact">
          <div>
            <h2 id="contact-title">{t.contact.title}</h2>
            <p>{t.contact.intro}</p>
            <ul className="contact__links">
              <li>
                <a href={`mailto:${links.email}`}>{links.email}</a>
              </li>
              <li>
                <a href={links.linkedin} target="_blank" rel="me noopener noreferrer">
                  LinkedIn <Arrow dir="out" />
                </a>
              </li>
              <li>
                <a href={links.github} target="_blank" rel="me noopener noreferrer">
                  GitHub <Arrow dir="out" />
                </a>
              </li>
              <li>
                <a href={links.instagram} target="_blank" rel="me noopener noreferrer">
                  Instagram <Arrow dir="out" />
                </a>
              </li>
            </ul>
          </div>
          <ContactForm t={t.contact} locale={locale} />
        </div>
      </section>
    </>
  );
}
