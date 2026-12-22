import type { Project } from "@/data/projectTypes";

const DIR = "/Projets/PoésieDeLâme";

/**
 * Contenu éditorial du projet Poésie de l’Âme.
 * Modifie ce fichier pour ajuster textes, médias et ordre des sections.
 */
export const poesieDeLameProject: Project = {
  slug: "poesie-de-lame",
  title: "Poésie de l’Âme",
  subtitle: "Un univers dédié au yoga, à la diététique et au bien-être.",
  cardDescription:
    "Un univers dédié au yoga, à la diététique et au bien-être.",
  cardServices: "Identité visuelle · Webdesign · Développement",
  tags: ["identite-visuelle", "web-design", "site-web", "direction-artistique"],
  tone: "mist",
  completedAt: null,
  seoDescription:
    "Identité visuelle et site web pour Poésie de l’Âme — yoga, diététique et bien-être par Cindy Belz.",
  card: {
    image: {
      src: `${DIR}/Poesie_de_lame_card.jpg`,
      alt: "Aperçu du projet Poésie de l’Âme",
    },
    hoverVideo: `${DIR}/video_site_navigation.opt.mp4`,
  },
  sections: [
    {
      type: "intro",
      title: "Poésie de l’Âme",
      presentation:
        "Une identité et une expérience web pour réunir les pratiques de yoga, de diététique et de bien-être de Cindy Belz.",
      visual: {
        src: `${DIR}/Poesie_de_lame_card.jpg`,
        alt: "Visuel principal du projet Poésie de l’Âme",
      },
    },
    {
      type: "meta",
      fields: [
        { label: "Cliente", value: "Cindy Belz" },
        {
          label: "Activité",
          value: "Professeure de yoga et diététicienne",
        },
        {
          label: "Prestations",
          value:
            "Identité visuelle, direction artistique, webdesign et développement",
        },
        {
          label: "Livrables",
          value: "Logo, charte graphique, site web et templates Instagram",
        },
      ],
    },
    {
      type: "masonry",
      media: [
        {
          kind: "video",
          src: `${DIR}/Composition 1_5.mp4`,
          poster: `${DIR}/Mockup.png`,
          alt: "Animation de l’identité visuelle Poésie de l’Âme",
          autoplay: true,
          width: 1080,
          height: 1920,
        },
        {
          src: `${DIR}/Mockup.png`,
          alt: "Cartes de visite Poésie de l’Âme — logo PA et charte visuelle",
          width: 2048,
          height: 1424,
        },
        {
          src: `${DIR}/phones.png`,
          alt: "Templates Instagram Poésie de l’Âme — stories et publication",
          width: 1009,
          height: 632,
        },
        {
          src: `${DIR}/P2A_post_1.jpg`,
          alt: "Post Instagram Poésie de l’Âme — Les Nimayas du Yoga",
          width: 1080,
          height: 1350,
        },
        {
          src: `${DIR}/P2A_post_2.jpg`,
          alt: "Post Instagram Poésie de l’Âme — Ralentir n’est pas",
          width: 1080,
          height: 1350,
        },
        {
          src: `${DIR}/yoga photoshoot.jpg`,
          alt: "Séance photo yoga Poésie de l’Âme en bord de mer",
          width: 1639,
          height: 2048,
        },
        {
          src: `${DIR}/IMG_0426.JPG`,
          alt: "Posture de yoga sur la plage pour Poésie de l’Âme",
          width: 3024,
          height: 4032,
        },
      ],
    },
    {
      type: "outcome",
      title: "Le site web",
      video: {
        src: `${DIR}/video_site_navigation.opt.mp4`,
        poster: `${DIR}/Poesie_de_lame_card.jpg`,
        alt: "Vidéo de navigation du site Poésie de l’Âme",
      },
      siteUrl: "https://www.poesiedelame.com/",
      siteLabel: "Visiter le site",
    },
  ],
};
