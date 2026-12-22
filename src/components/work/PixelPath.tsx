import type { Locale, T } from "@/lib/i18n";

/** The route of one pixel through the real modules of the design, named as in the VHDL. */
const software: T[] = [
  { fr: "Cœur ARM : la logique du jeu", en: "ARM core: the game logic" },
  { fr: "Registres AXI : caméra, huit acteurs", en: "AXI registers: camera, eight actors" },
];

const hardware: { module: string; does: T; out: T }[] = [
  { module: "mapBram", does: { fr: "Quelle tuile\u00a0?", en: "Which tile?" }, out: { fr: "6 bits", en: "6 bits" } },
  { module: "tileBram", does: { fr: "Quel point de la tuile\u00a0?", en: "Which dot of the tile?" }, out: { fr: "4 bits", en: "4 bits" } },
  { module: "pixelBram", does: { fr: "Quelle couleur\u00a0?", en: "Which colour?" }, out: { fr: "24 bits", en: "24 bits" } },
  { module: "foregroundRender", does: { fr: "Un acteur devant\u00a0?", en: "An actor in front?" }, out: { fr: "HDMI", en: "HDMI" } },
];

export function PixelPath({ locale }: { locale: Locale }) {
  return (
    <div className="plan pixel">
      <ol className="pixel__soft">
        {software.map((s) => (
          <li key={s.en}>{s[locale]}</li>
        ))}
      </ol>
      <ol className="pixel__hard" aria-label="VHDL">
        {hardware.map((h) => (
          <li key={h.module}>
            <code>{h.module}</code>
            <span>{h.does[locale]}</span>
            <b>{h.out[locale]}</b>
          </li>
        ))}
      </ol>
    </div>
  );
}
