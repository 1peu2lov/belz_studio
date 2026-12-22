"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useSyncExternalStore,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import gsap from "gsap";

import { ProjectCard } from "@/components/projects/ProjectCard/ProjectCard";
import { getProjectStatus, projects } from "@/data/projects";
import { cn } from "@/utils/cn";

import styles from "./ProjectGallery.module.css";

const DRAG_THRESHOLD_PX = 10;
const LOOP_COPIES = 3;
const DRAG_LERP = 0.22;
const WHEEL_LERP = 0.16;
const COAST_FRICTION = 0.945;
const COAST_STOP_VELOCITY = 0.015;
const NATIVE_SCROLL_QUERY = "(max-width: 47.9375rem), (pointer: coarse)";

const galleryProjects = projects.filter(
  (project) => getProjectStatus(project) !== "teaser",
);

type MotionMode = "idle" | "drag" | "coast" | "wheel";

function subscribeNativeScroll(onStoreChange: () => void) {
  const media = window.matchMedia(NATIVE_SCROLL_QUERY);
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getNativeScrollSnapshot() {
  return window.matchMedia(NATIVE_SCROLL_QUERY).matches;
}

function getNativeScrollServerSnapshot() {
  return true;
}

function wrapValue(value: number, loop: number) {
  if (loop <= 0) {
    return value;
  }

  let next = value % loop;
  if (next > 0) {
    next -= loop;
  }
  if (next <= -loop) {
    next += loop;
  }
  return next;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ProjectGallery() {
  const nativeScroll = useSyncExternalStore(
    subscribeNativeScroll,
    getNativeScrollSnapshot,
    getNativeScrollServerSnapshot,
  );

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  const currentXRef = useRef(0);
  const targetXRef = useRef(0);
  const startXRef = useRef(0);
  const pointerStartRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragArmedRef = useRef(false);
  const didDragRef = useRef(false);
  const suppressClickRef = useRef(false);
  const velocityRef = useRef(0);
  const lastPointerXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);
  const lastFrameTimeRef = useRef(0);
  const lastRenderXRef = useRef(0);
  const activePointerRef = useRef<number | null>(null);
  const loopWidthRef = useRef(0);
  const wrappingScrollRef = useRef(false);
  const motionModeRef = useRef<MotionMode>("idle");
  const rafRef = useRef<number | null>(null);

  const measureLoopWidth = useCallback(() => {
    const track = trackRef.current;
    if (!track) {
      loopWidthRef.current = 0;
      return 0;
    }

    const slides = track.querySelectorAll<HTMLElement>("[data-slide]");
    const first = slides[0];
    const secondSetFirst = slides[galleryProjects.length];
    const loop =
      first && secondSetFirst ? secondSetFirst.offsetLeft - first.offsetLeft : 0;
    loopWidthRef.current = loop;
    return loop;
  }, []);

  const renderX = useCallback((value: number) => {
    const track = trackRef.current;
    if (!track) {
      return;
    }

    gsap.set(track, { x: wrapValue(value, loopWidthRef.current) });
  }, []);

  const stopMotionLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const tickMotion = useCallback(
    (now: number) => {
      const mode = motionModeRef.current;
      const previousTime = lastFrameTimeRef.current || now;
      const dt = Math.min(32, Math.max(8, now - previousTime));
      lastFrameTimeRef.current = now;

      if (prefersReducedMotion()) {
        currentXRef.current = targetXRef.current;
        renderX(currentXRef.current);
        motionModeRef.current = "idle";
        rafRef.current = null;
        return;
      }

      if (mode === "drag" || mode === "wheel") {
        const lerp = mode === "drag" ? DRAG_LERP : WHEEL_LERP;
        const frameLerp = 1 - Math.pow(1 - lerp, dt / 16.67);
        currentXRef.current +=
          (targetXRef.current - currentXRef.current) * frameLerp;

        if (
          mode === "wheel" &&
          Math.abs(targetXRef.current - currentXRef.current) < 0.15
        ) {
          currentXRef.current = targetXRef.current;
          motionModeRef.current = "idle";
        }
      } else if (mode === "coast") {
        currentXRef.current += velocityRef.current * dt;
        targetXRef.current = currentXRef.current;
        velocityRef.current *= Math.pow(COAST_FRICTION, dt / 16.67);

        if (Math.abs(velocityRef.current) < COAST_STOP_VELOCITY) {
          velocityRef.current = 0;
          motionModeRef.current = "idle";
        }
      }

      const moved = currentXRef.current - lastRenderXRef.current;
      if (mode === "drag") {
        velocityRef.current = velocityRef.current * 0.72 + (moved / dt) * 0.28;
      }
      lastRenderXRef.current = currentXRef.current;
      renderX(currentXRef.current);

      if (motionModeRef.current === "idle") {
        rafRef.current = null;
        return;
      }

      rafRef.current = requestAnimationFrame(tickMotion);
    },
    [renderX],
  );

  const startMotionLoop = useCallback(() => {
    if (rafRef.current !== null) {
      return;
    }

    lastFrameTimeRef.current = performance.now();
    rafRef.current = requestAnimationFrame(tickMotion);
  }, [tickMotion]);

  const wrapNativeScroll = useCallback(() => {
    const viewport = viewportRef.current;
    const loop = loopWidthRef.current || measureLoopWidth();
    if (!viewport || loop <= 0 || wrappingScrollRef.current) {
      return;
    }

    if (viewport.scrollLeft >= loop * 2) {
      wrappingScrollRef.current = true;
      viewport.scrollLeft -= loop;
      wrappingScrollRef.current = false;
    } else if (viewport.scrollLeft <= 0) {
      wrappingScrollRef.current = true;
      viewport.scrollLeft += loop;
      wrappingScrollRef.current = false;
    }
  }, [measureLoopWidth]);

  useEffect(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) {
      return;
    }

    measureLoopWidth();

    if (nativeScroll) {
      stopMotionLoop();
      gsap.set(track, { clearProps: "transform,x" });
      currentXRef.current = 0;
      targetXRef.current = 0;
      motionModeRef.current = "idle";

      const loop = loopWidthRef.current;
      if (loop > 0) {
        viewport.scrollLeft = loop;
      }

      const onScroll = () => {
        wrapNativeScroll();
      };

      viewport.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", measureLoopWidth);

      return () => {
        viewport.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", measureLoopWidth);
      };
    }

    viewport.scrollLeft = 0;
    renderX(currentXRef.current);

    const onResize = () => {
      measureLoopWidth();
      renderX(currentXRef.current);
    };

    const onWheel = (event: WheelEvent) => {
      if (isDraggingRef.current) {
        return;
      }

      const horizontal =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.shiftKey;
      if (!horizontal) {
        return;
      }

      event.preventDefault();
      const delta = event.shiftKey && event.deltaX === 0 ? event.deltaY : event.deltaX;
      targetXRef.current -= delta;
      motionModeRef.current = "wheel";
      startMotionLoop();
    };

    viewport.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", onResize);

    return () => {
      viewport.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
      stopMotionLoop();
    };
  }, [
    measureLoopWidth,
    nativeScroll,
    renderX,
    startMotionLoop,
    stopMotionLoop,
    wrapNativeScroll,
  ]);

  useEffect(() => {
    const section = sectionRef.current;
    const cursor = cursorRef.current;
    if (!section || !cursor) {
      return;
    }

    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    gsap.set(cursor, { xPercent: -50, yPercent: -50, autoAlpha: 0 });

    const syncCursorMode = () => {
      const enabled = finePointer.matches && !reducedMotion.matches;
      section.classList.toggle(styles.cursorActive, enabled);
      if (!enabled) {
        gsap.set(cursor, { autoAlpha: 0 });
      }
    };

    syncCursorMode();
    finePointer.addEventListener("change", syncCursorMode);
    reducedMotion.addEventListener("change", syncCursorMode);

    const onMove = (event: MouseEvent) => {
      if (!finePointer.matches || reducedMotion.matches) {
        return;
      }

      const rect = section.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (!inside) {
        gsap.to(cursor, { autoAlpha: 0, duration: 0.15, overwrite: true });
        return;
      }

      gsap.to(cursor, {
        autoAlpha: 1,
        x: event.clientX,
        y: event.clientY,
        duration: 0.18,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    const onLeave = () => {
      gsap.to(cursor, { autoAlpha: 0, duration: 0.15, overwrite: true });
    };

    window.addEventListener("mousemove", onMove);
    section.addEventListener("mouseleave", onLeave);

    return () => {
      finePointer.removeEventListener("change", syncCursorMode);
      reducedMotion.removeEventListener("change", syncCursorMode);
      window.removeEventListener("mousemove", onMove);
      section.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (nativeScroll) {
      return;
    }

    if (event.button !== 0 && event.pointerType === "mouse") {
      return;
    }

    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }

    activePointerRef.current = event.pointerId;
    dragArmedRef.current = true;
    isDraggingRef.current = false;
    didDragRef.current = false;
    suppressClickRef.current = false;
    startXRef.current = currentXRef.current;
    pointerStartRef.current = event.clientX;
    lastPointerXRef.current = event.clientX;
    lastPointerTimeRef.current = performance.now();
    velocityRef.current = 0;
    motionModeRef.current = "idle";
    stopMotionLoop();
    targetXRef.current = currentXRef.current;
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (
      !dragArmedRef.current ||
      activePointerRef.current !== event.pointerId
    ) {
      return;
    }

    const delta = event.clientX - pointerStartRef.current;

    // Drag seulement après le seuil → le clic reste possible.
    if (!isDraggingRef.current) {
      if (Math.abs(delta) < DRAG_THRESHOLD_PX) {
        return;
      }

      const viewport = viewportRef.current;
      if (!viewport) {
        return;
      }

      isDraggingRef.current = true;
      didDragRef.current = true;
      suppressClickRef.current = true;
      viewport.setPointerCapture(event.pointerId);
      viewport.classList.add(styles.isDragging);
      startXRef.current = currentXRef.current;
      pointerStartRef.current = event.clientX;
    }

    event.preventDefault();

    const now = performance.now();
    const dt = now - lastPointerTimeRef.current;
    if (dt > 0) {
      const instant = (event.clientX - lastPointerXRef.current) / dt;
      velocityRef.current = velocityRef.current * 0.65 + instant * 0.35;
    }
    lastPointerXRef.current = event.clientX;
    lastPointerTimeRef.current = now;

    targetXRef.current =
      startXRef.current + (event.clientX - pointerStartRef.current);
    motionModeRef.current = "drag";

    if (prefersReducedMotion()) {
      currentXRef.current = targetXRef.current;
      renderX(currentXRef.current);
      return;
    }

    startMotionLoop();
  };

  const endDrag = (pointerId: number) => {
    if (activePointerRef.current !== pointerId) {
      return;
    }

    const viewport = viewportRef.current;
    const wasDragging = isDraggingRef.current;

    dragArmedRef.current = false;
    isDraggingRef.current = false;
    activePointerRef.current = null;
    viewport?.classList.remove(styles.isDragging);

    if (viewport?.hasPointerCapture(pointerId)) {
      viewport.releasePointerCapture(pointerId);
    }

    if (!wasDragging) {
      motionModeRef.current = "idle";
      return;
    }

    if (prefersReducedMotion() || Math.abs(velocityRef.current) < 0.04) {
      targetXRef.current = currentXRef.current;
      motionModeRef.current = "idle";
      stopMotionLoop();
      renderX(currentXRef.current);
      return;
    }

    motionModeRef.current = "coast";
    startMotionLoop();
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    endDrag(event.pointerId);
  };

  const onPointerCancel = (event: ReactPointerEvent<HTMLDivElement>) => {
    endDrag(event.pointerId);
  };

  const onCardClick = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (suppressClickRef.current || didDragRef.current) {
      event.preventDefault();
      event.stopPropagation();
      suppressClickRef.current = false;
      didDragRef.current = false;
    }
  };

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="project-gallery-title"
    >
      <h2 id="project-gallery-title" className="sr-only">
        Projets sélectionnés
      </h2>

      <div
        ref={viewportRef}
        className={cn(styles.viewport, nativeScroll && styles.nativeScroll)}
        onPointerDown={nativeScroll ? undefined : onPointerDown}
        onPointerMove={nativeScroll ? undefined : onPointerMove}
        onPointerUp={nativeScroll ? undefined : onPointerUp}
        onPointerCancel={nativeScroll ? undefined : onPointerCancel}
      >
        <ul ref={trackRef} className={styles.track}>
          {Array.from({ length: LOOP_COPIES }, (_, copyIndex) =>
            galleryProjects.map((project) => {
              const isClone = copyIndex > 0;

              return (
                <li
                  key={`${project.slug}-${copyIndex}`}
                  className={styles.slide}
                  data-slide=""
                  aria-hidden={isClone || undefined}
                  inert={isClone || undefined}
                >
                  <ProjectCard
                    project={project}
                    variant="gallery"
                    className={styles.card}
                    mediaClassName={styles.media}
                    draggable={false}
                    onClick={nativeScroll ? undefined : onCardClick}
                  />
                </li>
              );
            }),
          )}
        </ul>
      </div>

      <div ref={cursorRef} className={styles.dragCursor} aria-hidden="true">
        Drag
      </div>
    </section>
  );
}
