"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/dictionary";
import { type Locale, other } from "@/lib/i18n";
import { Close, ThemeIcon } from "./Icons";
import { Mark } from "./Mark";

type Theme = "noir" | "brume";

/** The browser's own bars follow the chosen theme, not the system one. */
const barColor: Record<Theme, string> = { noir: "#0c0e0d", brume: "#ece6d9" };

export function Header({ locale, nav }: { locale: Locale; nav: Dictionary["nav"] }) {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [here, setHere] = useState<string | null>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const close = () => drawer.current?.close();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Marks the section that crosses the upper third of the window.
  useEffect(() => {
    setHere(null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          setHere((id) => (isIntersecting ? target.id : id === target.id ? null : id));
        }
      },
      { rootMargin: "-35% 0px -65% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  // A menu left open must not lock the page once the window is wide enough for the full nav.
  useEffect(() => {
    drawer.current?.close();
    const wide = window.matchMedia("(min-width: 961px)");
    const onWide = () => wide.matches && drawer.current?.close();
    wide.addEventListener("change", onWide);
    return () => wide.removeEventListener("change", onWide);
  }, [pathname]);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next: Theme = root.dataset.theme === "brume" ? "noir" : "brume";
    root.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", barColor[next]);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  const home = `/${locale}/`;
  const links = [
    { href: `${home}#profil`, label: nav.about },
    { href: `${home}#projets`, label: nav.work },
    { href: `${home}#parcours`, label: nav.path },
    { href: `/${locale}/odyssey/`, label: nav.odyssey },
    { href: `${home}#contact`, label: nav.contact },
  ];
  const altLocale = other(locale);
  const altPath = pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${altLocale}`);

  const inOdyssey = pathname.startsWith(`/${locale}/odyssey`);
  const items = links.map((l) => (
    <li key={l.href}>
      <Link
        href={l.href}
        aria-current={
          inOdyssey && l.label === nav.odyssey
            ? "page"
            : here && l.href === `${home}#${here}`
              ? "location"
              : undefined
        }
        onClick={close}
      >
        {l.label}
      </Link>
    </li>
  ));
  const brand = (
    <Link href={home} className="brand" onClick={close}>
      <Mark className="brand__mark" />
      <span>Ludwig-Emmanuel Dufour</span>
    </Link>
  );
  const language = (
    <Link className="tool" href={altPath} hrefLang={altLocale} lang={altLocale} aria-label={nav.lang}>
      {altLocale.toUpperCase()}
    </Link>
  );
  const themeButton = (
    <button type="button" className="tool" onClick={toggleTheme} aria-label={nav.theme}>
      <ThemeIcon />
    </button>
  );

  return (
    <>
      <a className="skip" href="#main">
        {nav.skip}
      </a>
      <header className="header" data-solid={solid}>
        <div className="wrap header__inner">
          {brand}
          <nav className="nav" aria-label={nav.menu}>
            <ul>{items}</ul>
          </nav>
          <div className="header__tools">
            {language}
            {themeButton}
            <button
              type="button"
              className="tool header__menu"
              aria-haspopup="dialog"
              onClick={() => drawer.current?.showModal()}
            >
              {nav.menu}
            </button>
          </div>
        </div>
      </header>

      <dialog ref={drawer} className="drawer" aria-label={nav.menu}>
        <div className="drawer__top">
          {brand}
          <button type="button" className="tool" onClick={close} aria-label={nav.close} autoFocus>
            <Close />
          </button>
        </div>
        <nav aria-label={nav.menu}>
          <ul>{items}</ul>
        </nav>
      </dialog>
    </>
  );
}
