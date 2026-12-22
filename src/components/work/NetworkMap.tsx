import type { Locale, T } from "@/lib/i18n";

/**
 * The homelab network, as actually built.
 * The VLAN tags stay off the public page: they are a map of a live network.
 */
const zones: { id: string; runs: T }[] = [
  { id: "USERS", runs: { fr: "Postes et wifi", en: "Workstations and wifi" } },
  { id: "DMZ", runs: { fr: "cloudflared, Traefik", en: "cloudflared, Traefik" } },
  { id: "PUB", runs: { fr: "Nextcloud, Immich, Mealie", en: "Nextcloud, Immich, Mealie" } },
  { id: "IOT", runs: { fr: "Home Assistant, Thread", en: "Home Assistant, Thread" } },
  { id: "INFRA", runs: { fr: "Authelia, LLDAP, DNS", en: "Authelia, LLDAP, DNS" } },
  { id: "STORAGE", runs: { fr: "TrueNAS, ZFS, NFS", en: "TrueNAS, ZFS, NFS" } },
  { id: "DB", runs: { fr: "PostgreSQL, MariaDB, Redis", en: "PostgreSQL, MariaDB, Redis" } },
  { id: "MGMT", runs: { fr: "Proxmox, accès de secours", en: "Proxmox, fallback access" } },
];

export function NetworkMap({ locale }: { locale: Locale }) {
  return (
    <div className="plan net">
      <ol className="net__in">
        <li>Internet</li>
        <li>{locale === "fr" ? "Tunnel Cloudflare" : "Cloudflare tunnel"}</li>
      </ol>
      <p className="net__wall">OPNsense</p>
      <ul className="net__zones">
        {zones.map((z) => (
          <li key={z.id}>
            <b>{z.id}</b> <span>{z.runs[locale]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
