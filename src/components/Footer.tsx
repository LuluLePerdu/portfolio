import type { Dictionary } from "@/content/dictionary";
import { links } from "@/content/path";
import { Mark } from "./Mark";

export function Footer({ t }: { t: Dictionary["footer"] }) {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <Mark className="footer__mark" />
        <p>
          © {new Date().getFullYear()} Ludwig-Emmanuel Dufour
          <br />
          {t.signature} Fjelkore
        </p>
        <ul>
          <li>
            <a href={links.github} target="_blank" rel="me noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href={links.linkedin} target="_blank" rel="me noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href="#top">{t.top}</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
