import type { Locale, T } from "@/lib/i18n";
import { NetworkMap } from "./NetworkMap";
import { PixelPath } from "./PixelPath";

/** Real captures of the projects, in public/images/work/. */
const shots: Record<string, { w: number; h: number; alt: T; caption?: T }> = {
  "le-cerf-blanc": {
    w: 1264,
    h: 790,
    alt: {
      fr: "Page d’accueil du site du Cerf Blanc, une salle de réception à L’Assomption",
      en: "Home page of Le Cerf Blanc, a reception venue in L’Assomption",
    },
  },
  mennette: {
    w: 1600,
    h: 1103,
    alt: {
      fr: "Panneau de liège couvert de notes : les règles pour choisir le bon bouton selon les DEL allumées",
      en: "Cork board covered in notes, in French: the rules for picking the right button from the lit LEDs",
    },
    caption: {
      fr: "Les indices du jeu des DEL, tels qu’affichés dans la console.",
      en: "The clues of the LED game, as shown in the console.",
    },
  },
  shackododo: {
    w: 1920,
    h: 1080,
    alt: {
      fr: "Interface de ShackoDodo : la liste des requêtes interceptées et, à droite, une requête POST en cours de modification",
      en: "The ShackoDodo interface: intercepted requests, and on the right a POST request being edited",
    },
    caption: { fr: "L’interface, avec du trafic d’exemple.", en: "The interface, with sample traffic." },
  },
  robosketch: {
    w: 1920,
    h: 1079,
    alt: {
      fr: "Application RoboSketch : une montagne et un soleil dessinés sur le canevas",
      en: "The RoboSketch app: a mountain and a sun drawn on the canvas",
    },
    caption: { fr: "Le canevas de l’application, sans robot connecté.", en: "The app’s canvas, with no robot connected." },
  },
};

const plans: Record<string, { Plan: (props: { locale: Locale }) => React.ReactElement; caption: T }> = {
  "aether-homelab": {
    Plan: NetworkMap,
    caption: {
      fr: "Huit zones en service sur onze VLANs. Environ 90 règles : entre les zones, tout est bloqué sauf les dépendances déclarées.",
      en: "Eight zones in use out of eleven VLANs. About 90 rules: between zones everything is blocked except declared dependencies.",
    },
  },
  "fpga-retro": {
    Plan: PixelPath,
    caption: {
      fr: "Sous la ligne, tout est du matériel décrit en VHDL.",
      en: "Below the line, everything is hardware described in VHDL.",
    },
  },
};

/** The project itself: a real capture, or the plan of what was built. */
export function ProjectImage({ slug, locale, captioned }: { slug: string; locale: Locale; captioned?: boolean }) {
  const shot = shots[slug];
  const plan = plans[slug];
  const caption = captioned ? (shot ?? plan)?.caption : undefined;
  return (
    <figure className="proof">
      {plan && <plan.Plan locale={locale} />}
      {shot && (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={`/images/work/${slug}.webp`}
          width={shot.w}
          height={shot.h}
          alt={shot.alt[locale]}
          loading={captioned ? "eager" : "lazy"}
          decoding="async"
        />
      )}
      {caption && <figcaption>{caption[locale]}</figcaption>}
    </figure>
  );
}
