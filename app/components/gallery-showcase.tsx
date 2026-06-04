"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  ImageIcon,
  X,
} from "lucide-react";

interface GalleryItem {
  title: string;
  subtitle: string;
  imageSrc: string;
}

interface GalleryShowcaseProps {
  items: GalleryItem[];
}

export function GalleryShowcase({ items }: GalleryShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const activeItem = items[activeIndex];
  const lightboxItem = lightboxIndex === null ? null : items[lightboxIndex];

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    setLightboxIndex(index);
  };

  const moveLightbox = useCallback((direction: -1 | 1) => {
    setLightboxIndex((currentIndex) => {
      if (currentIndex === null) return null;

      const nextIndex = (currentIndex + direction + items.length) % items.length;
      setActiveIndex(nextIndex);
      return nextIndex;
    });
  }, [items.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowLeft") moveLightbox(-1);
      if (event.key === "ArrowRight") moveLightbox(1);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, moveLightbox]);

  if (!activeItem) return null;

  const currentLightboxIndex = lightboxIndex ?? 0;

  return (
    <>
      <div className="mt-12 grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)]">
        <figure className="group relative min-h-[420px] overflow-hidden rounded-[8px] border border-white/10 bg-white/[0.035] shadow-[0_28px_80px_rgba(0,0,0,0.32)] sm:min-h-[560px]">
          <Image
            key={activeItem.imageSrc}
            src={activeItem.imageSrc}
            alt={activeItem.title}
            fill
            priority={activeIndex === 0}
            className="animate-fade-in object-cover transition duration-700 group-hover:scale-[1.035]"
            sizes="(max-width: 1024px) 100vw, 62vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,26,18,0.06)_0%,rgba(6,26,18,0.22)_46%,rgba(6,26,18,0.92)_100%)]" />
          <button
            type="button"
            onClick={() => openLightbox(activeIndex)}
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-white/18 bg-[var(--color-bg-dark)]/70 text-white backdrop-blur transition hover:border-[var(--color-gold)]/55 hover:bg-[var(--color-bg-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)]"
            aria-label={`Otwórz zdjęcie: ${activeItem.title}`}
          >
            <Expand className="h-4 w-4" />
          </button>
          <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
            <div className="flex items-center gap-3 text-[var(--color-gold)]">
              <span className="h-px w-10 bg-current" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.22em]">
                Kadr {String(activeIndex + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-4 max-w-2xl font-[family-name:var(--font-cormorant)] text-4xl font-semibold italic leading-none text-white sm:text-6xl">
              {activeItem.title}
            </h3>
            <p className="mt-3 max-w-xl text-sm font-semibold leading-6 text-[var(--color-text-light)]/78 sm:text-base">
              {activeItem.subtitle}
            </p>
          </figcaption>
        </figure>

        <div className="grid gap-4">
          <div className="rounded-[8px] border border-white/10 bg-white/[0.045] p-4 backdrop-blur">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-gold)]">
                  Kadry
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--color-text-light)]/68">
                  {items.length} zdjęcia z lokalu
                </p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-[var(--color-gold)]/25 bg-[var(--color-gold)]/10 text-[var(--color-gold)]">
                <ImageIcon className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-4 grid gap-3">
              {items.map((item, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`group grid min-h-24 grid-cols-[88px_1fr] items-center gap-4 rounded-[8px] border p-2 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)] ${
                      isActive
                        ? "border-[var(--color-gold)]/55 bg-[var(--color-gold)]/12"
                        : "border-white/8 bg-black/10 hover:border-white/18 hover:bg-white/[0.055]"
                    }`}
                    aria-pressed={isActive}
                  >
                    <span className="relative h-20 overflow-hidden rounded-[6px]">
                      <Image
                        src={item.imageSrc}
                        alt=""
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                        sizes="88px"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-gold)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="mt-1 block font-[family-name:var(--font-cormorant)] text-2xl font-semibold leading-none text-white">
                        {item.title}
                      </span>
                      <span className="mt-1.5 block text-xs font-semibold leading-5 text-[var(--color-text-light)]/62">
                        {item.subtitle}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {items.map((item, index) => (
              <button
                key={`${item.title}-preview`}
                type="button"
                onClick={() => openLightbox(index)}
                className="gallery-img-wrap group relative aspect-[4/3] overflow-hidden rounded-[8px] border border-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)]"
                aria-label={`Powiększ zdjęcie: ${item.title}`}
              >
                <Image
                  src={item.imageSrc}
                  alt=""
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 18vw"
                />
                <span className="gallery-overlay">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-white/16 bg-[var(--color-bg-dark)]/78 text-white backdrop-blur">
                    <Expand className="h-4 w-4" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {lightboxItem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--color-bg-dark)]/94 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`Podgląd zdjęcia: ${lightboxItem.title}`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setLightboxIndex(null);
          }}
        >
          <div className="relative grid w-full max-w-6xl gap-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-gold)]">
                  {String(currentLightboxIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </p>
                <h3 className="mt-1 truncate font-[family-name:var(--font-cormorant)] text-3xl font-semibold italic text-white sm:text-4xl">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] border border-white/14 bg-white/8 text-white transition hover:bg-white/14 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)]"
                aria-label="Zamknij podgląd"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative min-h-[58svh] overflow-hidden rounded-[8px] border border-white/12 bg-black/25 sm:min-h-[72svh]">
              <Image
                key={lightboxItem.imageSrc}
                src={lightboxItem.imageSrc}
                alt={lightboxItem.title}
                fill
                className="animate-fade-in object-contain"
                sizes="100vw"
              />
            </div>

            <div className="pointer-events-none absolute inset-y-20 left-0 right-0 flex items-center justify-between px-2 sm:px-4">
              <button
                type="button"
                onClick={() => moveLightbox(-1)}
                className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-white/14 bg-[var(--color-bg-dark)]/74 text-white backdrop-blur transition hover:border-[var(--color-gold)]/50 hover:bg-[var(--color-bg-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)]"
                aria-label="Poprzednie zdjęcie"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => moveLightbox(1)}
                className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-white/14 bg-[var(--color-bg-dark)]/74 text-white backdrop-blur transition hover:border-[var(--color-gold)]/50 hover:bg-[var(--color-bg-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)]"
                aria-label="Następne zdjęcie"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
