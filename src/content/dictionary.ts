import type { Locale } from "@/lib/i18n";

const fr = {
  meta: {
    title: "Ludwig-Emmanuel Dufour — Développeur full stack à Sherbrooke",
    description:
      "Étudiant en génie informatique à l’Université de Sherbrooke et développeur chez IBM Bromont. Développement full stack, infrastructure et auto-hébergement.",
  },
  nav: {
    about: "Profil",
    work: "Travaux",
    path: "Parcours",
    odyssey: "Odyssée",
    contact: "Contact",
    menu: "Menu",
    close: "Fermer",
    theme: "Changer de thème",
    lang: "English",
    skip: "Aller au contenu",
  },
  hero: {
    role: ["Génie informatique", "Développement full stack", "Infrastructure"],
    work: "Voir les travaux",
    cv: "Télécharger le CV",
  },
  about: {
    greeting: "Joyeux matin!",
    lead: "J’apprends en cassant des choses chez moi, pour ne pas les casser ailleurs.",
    body: [
      "Je suis étudiant en génie informatique à l’Université de Sherbrooke et développeur en stage chez IBM Bromont. Mon terrain de jeu va de l’interface jusqu’au serveur : applications web full stack, pipelines CI/CD, et l’infrastructure qui fait tourner tout ça.",
      "Le serveur que j’exploite chez moi me sert de terrain d’essai : on y apprend vite ce que les cours ne montrent pas.",
      "Quand je ne suis pas devant un terminal, je suis probablement en montagne, sur une paroi d’escalade ou sur ma moto.",
    ],
    portraitAlt: "Portrait de Ludwig-Emmanuel Dufour",
    band: "Qu’il ferme la terre et les eaux : le ciel, lui, reste ouvert.",
    bandLatin: "Terras licet et undas obstruat, at caelum certe patet.",
    bandSource: "Ovide, Métamorphoses",
  },
  work: {
    label: "Travaux",
    intro: "Des projets d’école, de hackathon et de sous-sol.",
    open: "Lire le projet",
    back: "Tous les travaux",
    next: "Projet suivant",
    role: "Rôle",
    team: "Équipe",
    duration: "Durée",
    stack: "Outils",
    source: "Code source",
    live: "Voir en ligne",
    context: "Contexte",
    approach: "Démarche",
    outcome: "Résultat",
  },
  path: {
    label: "Parcours",
    education: "Formation",
    skills: "Compétences",
    languages: "Langues",
  },
  odyssey: {
    title: "Odyssée",
    intro:
      "Des carnets de route, en photos. Là où je vais quand je ferme l’ordinateur, et d’où je reviens avec les idées plus claires.",
    open: "Ouvrir le carnet",
    back: "Tous les carnets",
  },
  contact: {
    title: "Écrivez-moi",
    intro:
      "Un stage, un projet, une question sur le homelab, ou simplement envie d’échanger : ma boîte est ouverte.",
    name: "Nom",
    email: "Courriel",
    subject: "Sujet (facultatif)",
    message: "Message",
    send: "Envoyer",
    sending: "Envoi…",
    sent: "Message envoyé. Je vous réponds rapidement.",
    needName: "Indiquez votre nom",
    needEmail: "Indiquez une adresse courriel valide",
    needMessage: "Écrivez votre message",
    error: "L’envoi a échoué. Écrivez-moi directement à",
  },
  viewer: {
    label: "Photos",
    previous: "Photo précédente",
    next: "Photo suivante",
    close: "Fermer",
  },
  footer: {
    signature: "Façonné par l’atelier",
    top: "Haut de page",
  },
};

export type Dictionary = typeof fr;

const en: Dictionary = {
  meta: {
    title: "Ludwig-Emmanuel Dufour — Full stack developer in Sherbrooke",
    description:
      "Computer engineering student at Université de Sherbrooke and developer at IBM Bromont. Full stack development, infrastructure and self-hosting.",
  },
  nav: {
    about: "Profile",
    work: "Work",
    path: "Path",
    odyssey: "Odyssey",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    theme: "Switch theme",
    lang: "Français",
    skip: "Skip to content",
  },
  hero: {
    role: ["Computer engineering", "Full stack development", "Infrastructure"],
    work: "See the work",
    cv: "Download résumé",
  },
  about: {
    greeting: "Joyeux matin!",
    lead: "I learn by breaking things at home, so I don’t break them anywhere else.",
    body: [
      "I study computer engineering at Université de Sherbrooke and I’m a developer intern at IBM Bromont. My ground runs from the interface down to the server: full stack web apps, CI/CD pipelines, and the infrastructure that keeps them running.",
      "The server I run at home is my proving ground: you learn fast there what classes don’t cover.",
      "When I’m not in a terminal, I’m probably in the mountains, on a climbing wall or on my motorcycle.",
    ],
    portraitAlt: "Portrait of Ludwig-Emmanuel Dufour",
    band: "Let him block the lands and the waves: the sky, at least, lies open.",
    bandLatin: "Terras licet et undas obstruat, at caelum certe patet.",
    bandSource: "Ovid, Metamorphoses",
  },
  work: {
    label: "Work",
    intro: "School projects, hackathon builds and basement experiments.",
    open: "Read the project",
    back: "All work",
    next: "Next project",
    role: "Role",
    team: "Team",
    duration: "Duration",
    stack: "Tools",
    source: "Source code",
    live: "View live",
    context: "Context",
    approach: "Approach",
    outcome: "Outcome",
  },
  path: {
    label: "Path",
    education: "Education",
    skills: "Skills",
    languages: "Languages",
  },
  odyssey: {
    title: "Odyssey",
    intro:
      "Travel journals, in photos. Where I go when I close the laptop, and where I come back from with a clearer head.",
    open: "Open the journal",
    back: "All journals",
  },
  contact: {
    title: "Write to me",
    intro:
      "An internship, a project, a question about the homelab, or just to talk: my inbox is open.",
    name: "Name",
    email: "Email",
    subject: "Subject (optional)",
    message: "Message",
    send: "Send",
    sending: "Sending…",
    sent: "Message sent. I’ll get back to you soon.",
    needName: "Enter your name",
    needEmail: "Enter a valid email address",
    needMessage: "Write your message",
    error: "Sending failed. Write to me directly at",
  },
  viewer: {
    label: "Photos",
    previous: "Previous photo",
    next: "Next photo",
    close: "Close",
  },
  footer: {
    signature: "Crafted by the studio",
    top: "Back to top",
  },
};

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
