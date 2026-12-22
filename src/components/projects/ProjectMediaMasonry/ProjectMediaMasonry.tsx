import Image from "next/image";

import type { ProjectMasonryItem } from "@/data/projects";
import { encodePublicPath } from "@/lib/assets";
import { cn } from "@/utils/cn";

import { NadsCircleLogo } from "./NadsCircleLogo";
import styles from "./ProjectMediaMasonry.module.css";

type ProjectMediaMasonryProps = {
  title?: string;
  body?: string;
  media: ProjectMasonryItem[];
};

function isVideoItem(
  item: ProjectMasonryItem,
): item is Extract<ProjectMasonryItem, { kind: "video" }> {
  return item.kind === "video";
}

function columnCount(length: number) {
  if (length <= 1) {
    return 1;
  }

  if (length === 2) {
    return 2;
  }

  return 3;
}

export function ProjectMediaMasonry({
  title,
  body,
  media,
}: ProjectMediaMasonryProps) {
  if (media.length === 0) {
    return null;
  }

  const cols = columnCount(media.length);

  return (
    <section className={styles.section} aria-label={title ?? "Galerie"}>
      {(title || body) && (
        <div className={styles.head}>
          {title ? <h2 className={styles.title}>{title}</h2> : null}
          {body ? <p className={styles.body}>{body}</p> : null}
        </div>
      )}

      <div className={styles.masonry} data-cols={cols}>
        {media.map((item, index) => {
          const compact = !isVideoItem(item) && Boolean(item.maxHeight);
          const spinningLogo =
            !isVideoItem(item) &&
            item.src.endsWith("NADS_logo_red_circle_1.svg");

          return (
            <figure
              key={item.src}
              className={cn(
                styles.card,
                compact && styles.cardCompact,
                spinningLogo && styles.cardLogo,
              )}
            >
              {isVideoItem(item) ? (
                <video
                  className={styles.media}
                  src={encodePublicPath(item.src)}
                  poster={
                    item.poster ? encodePublicPath(item.poster) : undefined
                  }
                  width={item.width}
                  height={item.height}
                  autoPlay={item.autoplay ?? true}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  controls={false}
                  disablePictureInPicture
                  disableRemotePlayback
                  aria-label={item.alt}
                  style={{ aspectRatio: `${item.width} / ${item.height}` }}
                >
                  Votre navigateur ne prend pas en charge la lecture vidéo.
                </video>
              ) : item.src.endsWith("NADS_logo_red_circle_1.svg") ? (
                <NadsCircleLogo alt={item.alt} />
              ) : (
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading={index < 3 ? "eager" : "lazy"}
                  sizes={
                    cols === 1
                      ? "(max-width: 48rem) 100vw, 90vw"
                      : cols === 2
                        ? "(max-width: 48rem) 100vw, 45vw"
                        : "(max-width: 48rem) 100vw, 30vw"
                  }
                  unoptimized={item.src.toLowerCase().endsWith(".svg")}
                  className={cn(
                    styles.media,
                    item.maxHeight === "sm" && styles.mediaMaxSm,
                    item.maxHeight === "md" && styles.mediaMaxMd,
                  )}
                />
              )}
            </figure>
          );
        })}
      </div>
    </section>
  );
}
