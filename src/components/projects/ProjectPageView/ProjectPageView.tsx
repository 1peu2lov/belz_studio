"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

import {
  ProjectFullBleed,
  ProjectMediaGrid,
  ProjectPair,
  ProjectPortraitRow,
  ProjectTextMedia,
  ProjectVideo,
} from "@/components/projects/ProjectBlocks/ProjectBlocks";
import { ProjectMediaMasonry } from "@/components/projects/ProjectMediaMasonry/ProjectMediaMasonry";
import { ContactCTA } from "@/components/sections/ContactCTA/ContactCTA";
import { Button } from "@/components/ui/Button/Button";
import { LazyVideo } from "@/components/ui/LazyVideo/LazyVideo";
import {
  getProjectMetaFields,
  getProjectSiteLink,
  type Project,
  type ProjectSection,
} from "@/data/projects";
import { encodePublicPath } from "@/lib/assets";
import { createScrollReveal } from "@/lib/scrollReveal";
import { cn } from "@/utils/cn";

import styles from "./ProjectPageView.module.css";

type ProjectPageViewProps = {
  project: Project;
};

function revealBlock(block: HTMLElement) {
  return createScrollReveal({
    trigger: block,
    targets: block,
  });
}

function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const block = ref.current;
    if (!block) {
      return;
    }
    return revealBlock(block);
  }, []);

  return (
    <div ref={ref} className={styles.reveal}>
      {children}
    </div>
  );
}

function ProjectSiteButton({
  url,
  label,
}: {
  url: string;
  label: string;
}) {
  return (
    <Button
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.siteButton}
    >
      {label}
      <ArrowUpRight aria-hidden size={16} strokeWidth={1.75} />
    </Button>
  );
}

function renderSection(project: Project, section: ProjectSection, index: number) {
  switch (section.type) {
    case "intro": {
      const siteLink = getProjectSiteLink(project);
      const isSvg = section.visual.src.toLowerCase().endsWith(".svg");

      return (
        <header key={`intro-${index}`} className={styles.intro}>
          <div className={styles.introCopy}>
            <p className={styles.eyebrow}>Projet</p>
            <h1 id="project-title" className={styles.title}>
              {section.title}
            </h1>
            <p className={styles.presentation}>{section.presentation}</p>
            {siteLink ? (
              <div className={styles.introActions}>
                <ProjectSiteButton url={siteLink.url} label={siteLink.label} />
              </div>
            ) : null}
          </div>
          <figure
            className={cn(
              styles.introVisual,
              section.visual.fit === "contain" && styles.introVisualContain,
              section.visual.width &&
                section.visual.height &&
                styles.introVisualNative,
            )}
            style={
              section.visual.width && section.visual.height
                ? {
                    aspectRatio: `${section.visual.width} / ${section.visual.height}`,
                  }
                : undefined
            }
          >
            <Image
              src={section.visual.src}
              alt={section.visual.alt}
              fill
              preload
              sizes="(max-width: 48rem) 100vw, 38vw"
              unoptimized={isSvg}
              className={cn(
                styles.introVisualMedia,
                section.visual.fit === "contain" && styles.introVisualMediaContain,
              )}
            />
          </figure>
        </header>
      );
    }

    case "meta": {
      const fields = getProjectMetaFields(project);
      if (fields.length === 0) {
        return null;
      }

      return (
        <section
          key={`meta-${index}`}
          className={styles.meta}
          aria-label="Fiche projet"
        >
          <dl className={styles.metaList}>
            {fields.map((field) => (
              <div key={field.label} className={styles.metaRow}>
                <dt className={styles.metaLabel}>{field.label}</dt>
                <dd className={styles.metaValue}>
                  {field.href ? (
                    <a
                      href={field.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {field.value}
                    </a>
                  ) : (
                    field.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      );
    }

    case "split-text":
      return (
        <section
          key={`split-${index}`}
          className={styles.splitText}
          aria-labelledby={`split-title-${index}`}
        >
          <h2 id={`split-title-${index}`} className={styles.splitTitle}>
            {section.title}
          </h2>
          <p className={styles.splitBody}>{section.body}</p>
        </section>
      );

    case "full-bleed":
      return (
        <ProjectFullBleed
          key={`full-${index}`}
          title={section.title}
          body={section.body}
          media={section.media}
          fit={section.media.fit}
        />
      );

    case "pair":
      return <ProjectPair key={`pair-${index}`} media={section.media} />;

    case "text-media":
      return (
        <ProjectTextMedia
          key={`text-media-${index}`}
          title={section.title}
          body={section.body}
          media={section.media}
          mediaSide={section.mediaSide}
        />
      );

    case "grid":
      if (section.media.length === 0) {
        return null;
      }
      return (
        <ProjectMediaGrid
          key={`grid-${index}`}
          title={section.title}
          body={section.body}
          media={section.media}
          variant={section.variant}
        />
      );

    case "masonry":
      if (section.media.length === 0) {
        return null;
      }
      return (
        <ProjectMediaMasonry
          key={`masonry-${index}`}
          title={section.title}
          body={section.body}
          media={section.media}
        />
      );

    case "video":
      return (
        <ProjectVideo
          key={`video-${index}`}
          title={section.title}
          body={section.body}
          src={section.src}
          poster={section.poster}
          alt={section.alt}
          autoplay={section.autoplay ?? true}
          aspect={section.aspect}
        />
      );

    case "portrait-row":
      return (
        <ProjectPortraitRow
          key={`portrait-${index}`}
          title={section.title}
          body={section.body}
          video={section.video}
          sideMedia={section.sideMedia}
        />
      );

    case "outcome": {
      const siteLink = section.siteUrl
        ? {
            url: section.siteUrl,
            label: section.siteLabel ?? "Visiter le site",
          }
        : null;

      return (
        <section
          key={`outcome-${index}`}
          className={styles.outcome}
          aria-labelledby={
            section.title ? `outcome-title-${index}` : undefined
          }
        >
          {section.title || siteLink ? (
            <div className={styles.outcomeHead}>
              {section.title ? (
                <h2
                  id={`outcome-title-${index}`}
                  className={styles.outcomeTitle}
                >
                  {section.title}
                </h2>
              ) : null}
              {siteLink ? (
                <div className={styles.outcomeActions}>
                  <ProjectSiteButton
                    url={siteLink.url}
                    label={siteLink.label}
                  />
                </div>
              ) : null}
            </div>
          ) : null}
          {section.video ? (
            <figure className={styles.outcomeVideo}>
              <video
                className={styles.outcomePlayer}
                src={encodePublicPath(section.video.src)}
                poster={
                  section.video.poster
                    ? encodePublicPath(section.video.poster)
                    : undefined
                }
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                controls={false}
                disablePictureInPicture
                disableRemotePlayback
                aria-label={
                  section.video.alt ?? "Vidéo de navigation du projet"
                }
              >
                Votre navigateur ne prend pas en charge la lecture vidéo.
              </video>
            </figure>
          ) : null}
        </section>
      );
    }

    case "contact":
      // CTA global unique — rendu via <ContactCTA /> hors sections projet.
      return null;

    default:
      return null;
  }
}

export function ProjectPageView({ project }: ProjectPageViewProps) {
  const sections = project.sections;
  const status = project.status ?? "ready";
  const isInProgress =
    status === "in-progress" || project.tags.includes("en-cours");

  if (!sections || sections.length === 0) {
    return (
      <>
        <div className={styles.page}>
          <div className={styles.container}>
            <Reveal>
              <section
                className={styles.fallback}
                aria-labelledby="project-title"
              >
                <p className={styles.eyebrow}>
                  {isInProgress ? "En cours" : "Projet"}
                </p>
                <h1 id="project-title" className={styles.title}>
                  {project.title}
                </h1>
                <p className={styles.presentation}>{project.subtitle}</p>
                <p className={styles.splitBody}>
                  {isInProgress ? "Le projet arrive bientôt." : "Contenu à venir."}
                </p>
                <Link href="/projets" className={styles.back}>
                  Retour aux projets
                </Link>
              </section>
            </Reveal>
          </div>
        </div>
        <ContactCTA />
      </>
    );
  }

  const contentSections = sections.filter(
    (section) => section.type !== "contact",
  );

  return (
    <>
      <div className={styles.page}>
        <div className={styles.container}>
          {contentSections.map((section, index) => {
            const content = renderSection(project, section, index);
            if (!content) {
              return null;
            }

            return <Reveal key={`${section.type}-${index}`}>{content}</Reveal>;
          })}
          <Reveal>
            <Link href="/projets" className={styles.back}>
              Retour aux projets
            </Link>
          </Reveal>
        </div>
      </div>
      <ContactCTA />
    </>
  );
}
