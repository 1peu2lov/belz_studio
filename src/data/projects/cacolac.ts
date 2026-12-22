import type { Project } from "@/data/projectTypes";

const DIR = "/Projets/Cacolac";

/**
 * Contenu éditorial du projet Cacolac.
 * Modifie ce fichier pour ajuster textes, médias et ordre des sections.
 */
export const cacolacProject: Project = {
  slug: "cacolac",
  title: "Cacolac",
  subtitle:
    "Une identité packaging renouvelée pour la marque iconique du lait chocolaté.",
  cardDescription:
    "Une identité packaging renouvelée pour la marque iconique du lait chocolaté.",
  cardServices: "Packaging · Identité visuelle · Direction artistique",
  tags: ["packaging", "identite-visuelle", "direction-artistique", "branding"],
  tone: "deep",
  completedAt: null,
  seoDescription:
    "Refonte packaging et identité visuelle Cacolac — gammes Original, menthe, noisette et lait-fraise.",
  card: {
    image: {
      src: `${DIR}/cacola_card.webp`,
      alt: "Identité visuelle Cacolac",
    },
    hoverVideo: `${DIR}/cacola_site_video.opt.mp4`,
  },
  sections: [
    {
      type: "intro",
      title: "Cacolac",
      presentation:
        "Une direction artistique et un packaging renouvelés pour faire rayonner la marque autour de ses saveurs et de son héritage.",
      visual: {
        src: `${DIR}/Logo_cacolac.jpg`,
        alt: "Logo et univers graphique Cacolac",
      },
    },
    {
      type: "meta",
      fields: [
        { label: "Marque", value: "Cacolac" },
        {
          label: "Activité",
          value: "Boissons lactées et lait chocolaté",
        },
        {
          label: "Prestations",
          value:
            "Direction artistique, identité visuelle, packaging et supports digitaux",
        },
        {
          label: "Livrables",
          value:
            "Logo, déclinaisons packaging (canettes), posts réseaux sociaux et site",
        },
      ],
    },
    {
      type: "masonry",
      media: [
        {
          src: `${DIR}/Logo_cacolac.jpg`,
          alt: "Logo Cacolac sur fond motif chocolaté",
          width: 1920,
          height: 1080,
        },
        {
          src: `${DIR}/canette_principal.png`,
          alt: "Canette Cacolac Original",
          width: 1182,
          height: 3117,
          maxHeight: "md",
        },
        {
          src: `${DIR}/canette_menthe.png`,
          alt: "Canette Cacolac Menthe",
          width: 1182,
          height: 3117,
          maxHeight: "md",
        },
        {
          src: `${DIR}/canette_noisette.png`,
          alt: "Canette Cacolac Noisette",
          width: 1182,
          height: 3117,
          maxHeight: "md",
        },
        {
          src: `${DIR}/canette_lait-fraise.png`,
          alt: "Canette Cacolac Lait-fraise",
          width: 1182,
          height: 3117,
          maxHeight: "md",
        },
        {
          src: `${DIR}/post_1.jpg`,
          alt: "Post Instagram Cacolac — visuel 1",
          width: 1080,
          height: 1350,
        },
        {
          src: `${DIR}/post_2.jpg`,
          alt: "Post Instagram Cacolac — visuel 2",
          width: 1080,
          height: 1350,
        },
        {
          src: `${DIR}/post_3.jpg`,
          alt: "Post Instagram Cacolac — visuel 3",
          width: 1080,
          height: 1350,
        },
      ],
    },
    {
      type: "outcome",
      title: "Le site web",
      video: {
        src: `${DIR}/cacola_site_video.opt.mp4`,
        poster: `${DIR}/Logo_cacolac.jpg`,
        alt: "Vidéo de navigation du site Cacolac",
      },
      siteUrl: "https://1peu2lov-cacolacsite.vercel.app/",
      siteLabel: "Visiter le site",
    },
  ],
};
