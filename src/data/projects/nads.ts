import type { Project } from "@/data/projectTypes";

const DIR = "/Projets/NADS";

/**
 * Contenu éditorial du projet NADS.
 * Modifie ce fichier pour ajuster textes, médias et ordre des sections.
 */
export const nadsProject: Project = {
  slug: "nads",
  title: "NADS",
  subtitle:
    "Site web et identité pour un service de nettoyage et d’entretien auto à domicile à Bordeaux.",
  cardDescription:
    "Site web et identité pour un service de nettoyage et d’entretien auto à domicile à Bordeaux, en collaboration avec Studio Nonchalant.",
  cardServices: "Identité visuelle (collab.) · Site web",
  tags: ["identite-visuelle", "web-design", "site-web"],
  tone: "deep",
  completedAt: null,
  seoDescription:
    "Identité visuelle et site web NADS — nettoyage, rénovation de phares et entretien automobile à domicile à Bordeaux, en collaboration avec Studio Nonchalant.",
  card: {
    image: {
      src: `${DIR}/NADS_card.svg`,
      alt: "Identité visuelle NADS",
    },
  },
  sections: [
    {
      type: "intro",
      title: "NADS",
      presentation:
        "NADS accompagne les automobilistes à Bordeaux avec un nettoyage, une rénovation de phares et un entretien réalisés à domicile. Le site présente les prestations, les tarifs et la prise de contact.",
      visual: {
        src: `${DIR}/NADS_card.svg`,
        alt: "Logo NADS — monogramme rouge sur fond sombre",
        fit: "contain",
        width: 430,
        height: 440,
      },
    },
    {
      type: "meta",
      fields: [
        { label: "Marque", value: "NADS" },
        {
          label: "Activité",
          value: "Nettoyage et entretien automobile à domicile — Bordeaux",
        },
        {
          label: "Collaboration",
          value: "Studio Nonchalant (@stud.nonchalant)",
          href: "https://www.instagram.com/stud.nonchalant/",
        },
        {
          label: "Prestations",
          value: "Identité visuelle · Site web",
        },
        {
          label: "Livrables",
          value: "Logo, univers graphique et site vitrine",
        },
      ],
    },
    {
      type: "masonry",
      media: [
        {
          src: `${DIR}/NADS_logo_red_circle_1.svg`,
          alt: "Logo circulaire NADS — monogramme et signature Nouret Auto Details Services",
          width: 475,
          height: 466,
        },
        {
          src: `${DIR}/WhatsApp Image 2026-08-01 at 12.25.34.jpeg`,
          alt: "Technicien NADS au volant, veste Porsche aux couleurs de la marque",
          width: 941,
          height: 1672,
        },
        {
          src: `${DIR}/WhatsApp Image 2026-08-01 at 12.25.34 (1).jpeg`,
          alt: "Habitacle automobile préparé pour une intervention NADS",
          width: 1086,
          height: 1448,
        },
        {
          src: `${DIR}/5bf43193588c08c20ed426c738148a8e.jpg`,
          alt: "Fond graphique NADS — dégradé rouge et noir",
          width: 1200,
          height: 1600,
        },
        {
          src: `${DIR}/Logo_icon_NADS.svg`,
          alt: "Icône NADS — monogramme rouge et noir",
          width: 348,
          height: 293,
        },
      ],
    },
    {
      type: "outcome",
      title: "Le site web",
      siteUrl: "https://www.nads.fr/",
      siteLabel: "Visiter le site",
    },
  ],
};
