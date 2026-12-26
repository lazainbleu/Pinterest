"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import Image from "next/image";
import { useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { cn } from "@/lib/utils";

export type GalleryPhoto = {
  id: string;
  src: string;
  alt: string;
  name?: string;
  rotation?: number;
  x?: number;
  y?: number;
  zIndex?: number;
};

const DEFAULT_PHOTOS: GalleryPhoto[] = [
  {
    id: "clean-film",
    name: "Clean Film",
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=88",
    alt: "Clean Film preset preview at a quiet shoreline",
    rotation: -15,
    x: -90,
    y: 10,
    zIndex: 10,
  },
  {
    id: "soft-vibe",
    name: "Soft Vibe",
    src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=88",
    alt: "Soft Vibe preset preview over a mountain lake",
    rotation: -3,
    x: -10,
    y: -15,
    zIndex: 20,
  },
  {
    id: "moody-blue",
    name: "Moody Blue",
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=88",
    alt: "Moody Blue preset preview in a natural landscape",
    rotation: 12,
    x: 75,
    y: 5,
    zIndex: 30,
  },
  {
    id: "golden-hour",
    name: "Golden Hour",
    src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1000&q=88",
    alt: "Golden Hour preset preview over warm open terrain",
  },
  {
    id: "minimal-tone",
    name: "Minimal Tone",
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=88",
    alt: "Minimal Tone preset preview in a green forest",
  },
];

const transition = {
  type: "spring",
  stiffness: 160,
  damping: 18,
  mass: 1,
} as const;

type ExpandableGalleryProps = {
  photos?: GalleryPhoto[];
  eyebrow?: string;
  title?: string;
  description?: string;
  exploreLabel?: string;
};

export function ExpandableGallery({
  photos = DEFAULT_PHOTOS,
  eyebrow = "THE LR PRESET PACK",
  title = "5 Carefully Crafted Presets",
  description = "For your everyday photos, travel shots, lifestyle content, and Instagram feed.",
  exploreLabel = "Explore the presets",
}: ExpandableGalleryProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const layoutGroupId = useId();
  const containerRef = useRef<HTMLDivElement>(null);

  useOutsideClick(containerRef, () => {
    if (isExpanded) setIsExpanded(false);
  });

  return (
    <section
      className="relative flex w-full min-h-[850px] flex-col items-center justify-start overflow-hidden bg-[var(--color-canvas)] px-4 md:px-8"
      aria-labelledby="preset-gallery-title"
    >
      <LayoutGroup id={layoutGroupId}>
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center">
          <div className="mb-2 flex h-12 w-full items-center justify-between px-4">
            <AnimatePresence>
              {isExpanded && (
                <motion.button
                  key="back-button"
                  type="button"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  onClick={() => setIsExpanded(false)}
                  className="z-50 flex min-h-11 items-center gap-2 text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-blue-deep)]"
                >
                  <span className="rounded-full bg-[var(--color-surface-soft)] p-2">
                    <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium">Go back</span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <motion.div
            ref={containerRef}
            layout
            className={cn(
              "relative w-full",
              isExpanded
                ? "grid grid-cols-2 gap-4 px-2 md:grid-cols-3 md:gap-8 md:px-4"
                : "flex flex-col items-center justify-start pt-4",
            )}
            transition={transition}
          >
            <div
              className={cn(
                "relative",
                isExpanded
                  ? "contents"
                  : "mb-8 flex h-[450px] w-full items-center justify-center",
              )}
            >
              {photos.map((photo, index) => {
                const isPrimary = index < 3;
                if (!isPrimary && !isExpanded) return null;

                return (
                  <motion.div
                    key={`card-${photo.id}`}
                    layoutId={`card-container-${photo.id}`}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      rotate: !isExpanded ? photo.rotation || 0 : 0,
                      x: !isExpanded ? photo.x || 0 : 0,
                      y: !isExpanded ? photo.y || 0 : 0,
                      zIndex: !isExpanded ? photo.zIndex || index : 10,
                    }}
                    transition={transition}
                    whileHover={
                      !isExpanded
                        ? {
                            scale: 1.05,
                            y: (photo.y || 0) - 15,
                            rotate: (photo.rotation || 0) * 0.8,
                            zIndex: 50,
                            transition: { type: "spring", stiffness: 400, damping: 25 },
                          }
                        : { scale: 1.02 }
                    }
                    className={cn(
                      "cursor-pointer overflow-hidden bg-[var(--color-surface-soft)]",
                      isExpanded
                        ? "relative aspect-[4/5] rounded-[18px] border-4 border-[var(--color-canvas)] shadow-[0_20px_50px_rgba(23,23,23,0.12)] md:border-[6px]"
                        : "absolute h-44 w-44 rounded-[18px] border-[6px] border-[var(--color-canvas)] shadow-[0_20px_50px_rgba(23,23,23,0.15)] md:h-60 md:w-60",
                    )}
                    onClick={() => !isExpanded && setIsExpanded(true)}
                    role={!isExpanded ? "button" : undefined}
                    tabIndex={!isExpanded ? 0 : undefined}
                    onKeyDown={(event) => {
                      if (!isExpanded && (event.key === "Enter" || event.key === " ")) {
                        event.preventDefault();
                        setIsExpanded(true);
                      }
                    }}
                  >
                    <motion.div
                      layoutId={`image-inner-${photo.id}`}
                      layout="position"
                      className="relative h-full w-full"
                      transition={transition}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        className="select-none object-cover pointer-events-none"
                        sizes={isExpanded ? "(max-width: 768px) 50vw, 33vw" : "240px"}
                        priority={isPrimary}
                      />
                      {isExpanded && photo.name && (
                        <span className="absolute inset-x-3 bottom-3 rounded-full bg-white/90 px-3 py-2 text-center text-sm font-medium text-[var(--color-ink)] backdrop-blur-sm">
                          {photo.name}
                        </span>
                      )}
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>

            <AnimatePresence>
              {!isExpanded && (
                <motion.div
                  key="stack-content"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="max-w-2xl space-y-8 text-center"
                >
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
                    {eyebrow}
                  </p>
                  <h2
                    id="preset-gallery-title"
                    className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-[var(--color-ink)] md:text-[40px]"
                  >
                    {title}
                  </h2>
                  <p className="mx-auto max-w-xl text-base leading-[1.55] text-[var(--color-body)]">
                    {description}
                  </p>

                  <div className="flex justify-center">
                    <Button
                      type="button"
                      onClick={() => setIsExpanded(true)}
                      className="h-12 cursor-pointer rounded-full px-8 group"
                    >
                      {exploreLabel}
                      <ArrowRight
                        className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </LayoutGroup>
    </section>
  );
}

export default ExpandableGallery;
