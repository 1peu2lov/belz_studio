import type { Project } from "@/data/projectTypes";

const DIR = "/Projets/Emergence";

/**
 * Projet annoncé : site e-commerce Emergence.
 * La card est en place ; le reste du contenu arrivera avec la livraison.
 */
export const emergenceProject: Project = {
  slug: "emergence",
  title: "Emergence",
  subtitle: "Réalisation d’un site e-commerce — projet à venir.",
  cardDescription: "Réalisation d’un site e-commerce — projet à venir.",
  cardServices: "Site e-commerce",
  tags: ["site-web", "web-design", "en-cours"],
  status: "in-progress",
  tone: "petrol",
  completedAt: null,
  seoDescription:
    "Emergence — réalisation d’un site e-commerce. Projet Belz Studio à venir.",
  card: {
    image: {
      src: `${DIR}/Emergence_card.svg`,
      alt: "Logo Emergence — script crème sur fond vert",
    },
  },
  sections: [
    {
      type: "intro",
      title: "Emergence",
      presentation:
        "Réalisation d’un site e-commerce. Le projet arrive bientôt.",
      visual: {
        src: `${DIR}/Emergence_card.svg`,
        alt: "Logo Emergence — script crème sur fond vert",
        fit: "contain",
        width: 430,
        height: 440,
      },
    },
  ],
};
