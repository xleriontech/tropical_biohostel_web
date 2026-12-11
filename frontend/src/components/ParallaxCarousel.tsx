"use client";

import { useState, useEffect, useCallback, useRef } from "react";

interface ParallaxImage {
  url: string;
  alt?: string;
}

interface ParallaxConfig {
  images: ParallaxImage[];
  intervalSeconds: number;
  transitionMode?: "fade" | "slide" | "zoom";
  transitionDuration?: number;
}

const FALLBACK_IMAGES: ParallaxImage[] = [
  { url: "/fotos/BioHostel10.webp", alt: "Cosmic Bungalow - cama y mándala" },
  { url: "/fotos/BioHostel2.webp", alt: "Pileta natural al aire libre" },
  { url: "/fotos/BioHostel9.webp", alt: "Habitación con mándalas" },
  { url: "/fotos/BioHostel6.webp", alt: "Rincón de descanso artesanal" },
  { url: "/fotos/BioHostel5.webp", alt: "Interior en bambú de Cosmic Bungalow" },
];

export default function ParallaxCarousel() {
  const [images, setImages] = useState<ParallaxImage[]>(FALLBACK_IMAGES);
  const [intervalSec, setIntervalSec] = useState(5);
  const [transitionMode, setTransitionMode] = useState<"fade" | "slide" | "zoom">("fade");
  const [transitionDuration, setTransitionDuration] = useState(600);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"}/config/parallax`)
      .then((res) => res.json())
      .then((data: ParallaxConfig) => {
        if (data.images && data.images.length > 0) setImages(data.images);
        if (data.intervalSeconds) setIntervalSec(data.intervalSeconds);
        if (data.transitionMode) setTransitionMode(data.transitionMode);
        if (data.transitionDuration) setTransitionDuration(data.transitionDuration);
      })
      .catch(() => {});
  }, []);

  // Parallax suave por DOM (sin re-render en scroll)
  useEffect(() => {
    const update = () => {
      rafRef.current = null;
      if (!parallaxRef.current) return;
      const y = window.scrollY * 0.35;
      parallaxRef.current.style.transform = `translate3d(0, ${y}px, 0)`;
    };
    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const advance = useCallback(() => {
    setCurrentIndex((prev) => {
      setPrevIndex(prev);
      return (prev + 1) % images.length;
    });
  }, [images.length]);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(advance, intervalSec * 1000);
    return () => clearInterval(timer);
  }, [images.length, intervalSec, advance]);

  useEffect(() => {
    if (prevIndex === null) return;
    const t = setTimeout(() => setPrevIndex(null), transitionDuration + 50);
    return () => clearTimeout(t);
  }, [prevIndex, transitionDuration]);

  const dur = transitionDuration;

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        ref={parallaxRef}
        className="absolute inset-0"
        style={{ willChange: "transform", transform: "translate3d(0,0,0)" }}
      >
        {images.map((img, i) => {
          const isCurrent = i === currentIndex;
          const isPrev = i === prevIndex;
          const visible = isCurrent || isPrev;

          let style: React.CSSProperties = {
            position: "absolute",
            inset: "-6% 0",
            opacity: isCurrent ? 1 : 0,
            transform: "scale(1.08)",
            transition: `opacity ${dur}ms ease-in-out`,
            zIndex: isCurrent ? 2 : isPrev ? 1 : 0,
            willChange: visible ? "opacity, transform" : "auto",
          };

          if (transitionMode === "slide") {
            style = {
              ...style,
              opacity: visible ? 1 : 0,
              transform: `translate3d(${isCurrent ? "0%" : isPrev ? "-18%" : "18%"}, 0, 0) scale(1.08)`,
              transition: visible ? `transform ${dur}ms ease-in-out, opacity ${dur}ms ease-in-out` : "none",
            };
          } else if (transitionMode === "zoom") {
            style = {
              ...style,
              opacity: isCurrent ? 1 : 0,
              transform: `scale(${isCurrent ? 1.08 : isPrev ? 1.18 : 1.08})`,
              transition: visible ? `transform ${dur}ms ease-out, opacity ${Math.round(dur * 0.8)}ms ease-in-out` : "none",
            };
          }

          return (
            <div key={i} style={style} aria-hidden={!isCurrent}>
              <img
                src={img.url}
                alt={img.alt || `Fondo ${i + 1}`}
                className="h-full w-full object-cover"
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                decoding={i === 0 ? "sync" : "async"}
              />
            </div>
          );
        })}
      </div>
      <div className="absolute inset-0 bg-black/40" />
    </div>
  );
}
