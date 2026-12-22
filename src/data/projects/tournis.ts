import type { Project } from "@/data/projectTypes";

const DIR = "/Projets/Tournis";

/**
 * Contenu éditorial du projet Tournis.
 * Modifie ce fichier pour ajuster textes, médias et ordre des sections.
 */
export const tournisProject: Project = {
  slug: "tournis",
  title: "Tournis",
  subtitle:
    "Refonte graphique et site web pour une joaillerie bordelaise — projet fictif.",
  cardDescription:
    "UX/UI et développement web pour la refonte d’une joaillerie bordelaise, en collaboration sur l’identité visuelle.",
  cardServices: "UX/UI · Développement web · Identité visuelle (collab.)",
  tags: ["web-design", "site-web", "identite-visuelle", "refonte"],
  tone: "deep",
  completedAt: null,
  seoDescription:
    "Tournis — refonte UX/UI et site web d’une joaillerie à Bordeaux, en collaboration avec LP Design sur l’identité visuelle. Projet fictif.",
  card: {
    image: {
      src: `${DIR}/TOURNIS_card.webp`,
      alt: "Brandboard Tournis — identité visuelle",
    },
    hoverVideo: `${DIR}/siteweb_tournis_video.opt.mp4`,
  },
  sections: [
    {
      type: "intro",
      title: "Tournis",
      presentation:
        "Une refonte graphique pour Tournis, joaillerie située à Bordeaux : identité visuelle soignée, supports print, expérience digitale et site web. Projet fictif.",
      visual: {
        src: `${DIR}/logo-entier.webp`,
        alt: "Logo Tournis Joaillerie — depuis 1896",
        fit: "contain",
        maxWidth: "sm",
      },
    },
    {
      type: "meta",
      fields: [
        { label: "Marque", value: "Tournis" },
        {
          label: "Activité",
          value: "Joaillerie — Bordeaux",
        },
        {
          label: "Nature",
          value: "Projet fictif — refonte graphique",
        },
        {
          label: "Rôle Belz Studio",
          value: "Design UX/UI · Développement web",
        },
        {
          label: "Collaboration",
          value:
            "LP Design (@lp.designn) — design graphique, logo, identité visuelle",
          href: "https://www.instagram.com/lp.designn/",
        },
        {
          label: "Prestations",
          value: "Identité visuelle · Supports print · UX/UI · Site web",
        },
        {
          label: "Livrables",
          value:
            "Logo, brandboard, papeterie, brochure, présence Pinterest et site web",
        },
      ],
    },
    {
      type: "masonry",
      media: [
        {
          src: `${DIR}/Brandboard.png`,
          alt: "Brandboard Tournis — logo, typo, couleurs, mockups et pattern",
          width: 1620,
          height: 1080,
        },
        {
          src: `${DIR}/mockup-cartedevisite.png`,
          alt: "Cartes de visite Tournis — recto logo et verso coordonnées Bordeaux",
          width: 3000,
          height: 2250,
        },
        {
          src: `${DIR}/mockup-invitation.png`,
          alt: "Papeterie Maison Tournis — chemise, invitation et lettre",
          width: 4500,
          height: 3500,
        },
        {
          src: `${DIR}/mockup-brochure.jpg`,
          alt: "Brochure dépliable Tournis Joaillerie",
          width: 2400,
          height: 1714,
        },
        {
          src: `${DIR}/mockup-pinterest.png`,
          alt: "Profil Pinterest Tournis — boards et identité digitale",
          width: 1920,
          height: 1080,
        },
      ],
    },
    {
      type: "split-text",
      title: "UX / UI et développement web",
      body: "À partir de cette identité, le travail UX/UI a structuré le parcours : présenter la maison, les collections et le contact dans une interface claire, calme et premium. Le développement web a ensuite matérialisé ces écrans — pour que le site porte la même exigence que le bijou : lisibilité, rythme et finition.",
    },
    {
      type: "outcome",
      title: "Le site web",
      video: {
        src: `${DIR}/siteweb_tournis_video.opt.mp4`,
        poster: `${DIR}/Brandboard.png`,
        alt: "Parcours du site web Tournis",
      },
      siteUrl: "https://tournis.netlify.app/",
      siteLabel: "Visiter le site",
    },
  ],
};
