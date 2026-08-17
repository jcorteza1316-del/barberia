"use client";

import { useState, useEffect, useCallback } from "react";

type MediaItem = {
  src: string;
  tipo: "imagen" | "video";
};

const MEDIA: MediaItem[] = [
  { src: "/trabajo1.jpeg", tipo: "imagen" },
  { src: "/trabajo2.jpeg", tipo: "imagen" },
  { src: "/trabajo5.mp4", tipo: "video" },
  { src: "/trabajo3.jpeg", tipo: "imagen" },
  { src: "/trabajo6.mp4", tipo: "video" },
  { src: "/trabajo4.jpeg", tipo: "imagen" },
];

export default function Carrusel() {
  const [actual, setActual] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const next = useCallback(
    () => setActual((p) => (p + 1) % MEDIA.length),
    []
  );
  const prev = useCallback(
    () => setActual((p) => (p - 1 + MEDIA.length) % MEDIA.length),
    []
  );

  useEffect(() => {
    const timer = setInterval(next, 4500);
    return () => clearInterval(timer);
  }, [next]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight")
        setLightbox((p) => ((p ?? 0) + 1) % MEDIA.length);
      if (e.key === "ArrowLeft")
        setLightbox((p) => ((p ?? 0) - 1 + MEDIA.length) % MEDIA.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const renderMedia = (item: MediaItem, i: number, className: string, onClick?: () => void) => {
    if (item.tipo === "video") {
      return (
        <video
          key={item.src}
          src={item.src}
          autoPlay
          loop
          muted
          playsInline
          onClick={onClick}
          className={className}
        />
      );
    }
    return (
      <img
        key={item.src}
        src={item.src}
        alt={`Trabajo realizado ${i + 1}`}
        onClick={onClick}
        className={className}
      />
    );
  };

  return (
    <>
      {/* Carrusel principal */}
      <div className="relative w-full max-w-5xl mx-auto">
        <div className="relative aspect-[16/9] overflow-hidden rounded-sm">
          {MEDIA.map((item, i) =>
            renderMedia(
              item,
              i,
              `absolute inset-0 w-full h-full object-cover cursor-pointer transition-all duration-1000 ease-in-out ${
                i === actual ? "opacity-100 scale-100" : "opacity-0 scale-105"
              }`,
              () => setLightbox(i)
            )
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-negro/40 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Flechas */}
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 border border-oro/30 bg-negro/40 backdrop-blur-sm text-oro flex items-center justify-center text-2xl hover:bg-oro hover:text-negro transition-all duration-300"
        >
          &#8249;
        </button>
        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 border border-oro/30 bg-negro/40 backdrop-blur-sm text-oro flex items-center justify-center text-2xl hover:bg-oro hover:text-negro transition-all duration-300"
        >
          &#8250;
        </button>

        {/* Indicadores */}
        <div className="flex justify-center gap-3 mt-6">
          {MEDIA.map((_, i) => (
            <button
              key={i}
              onClick={() => setActual(i)}
              className={`h-0.5 transition-all duration-500 ${
                i === actual
                  ? "w-10 bg-oro"
                  : "w-5 bg-blanco/20 hover:bg-blanco/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mt-8 max-w-5xl mx-auto">
        {MEDIA.map((item, i) => (
          <div
            key={item.src}
            onClick={() => setActual(i)}
            className={`relative aspect-square overflow-hidden cursor-pointer gallery-item transition-all duration-300 ${
              i === actual
                ? "ring-2 ring-oro ring-offset-2 ring-offset-negro"
                : "opacity-50 hover:opacity-80"
            }`}
          >
            {item.tipo === "video" ? (
              <video
                src={item.src}
                muted
                playsInline
                autoPlay
                loop
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={item.src}
                alt={`Miniatura ${i + 1}`}
                className="w-full h-full object-cover"
              />
            )}
            {item.tipo === "video" && (
              <div className="absolute top-2 right-2 bg-negro/60 rounded-full w-5 h-5 flex items-center justify-center">
                <span className="text-oro text-[8px]">&#9654;</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-negro/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-blanco/60 hover:text-oro text-3xl transition-colors z-10"
          >
            &#10005;
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((p) =>
                ((p ?? 0) - 1 + MEDIA.length) % MEDIA.length
              );
            }}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-blanco/60 hover:text-oro text-4xl transition-colors"
          >
            &#8249;
          </button>

          {MEDIA[lightbox].tipo === "video" ? (
            <video
              src={MEDIA[lightbox].src}
              autoPlay
              loop
              muted
              playsInline
              controls
              className="max-w-full max-h-[85vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <img
              src={MEDIA[lightbox].src}
              alt={`Trabajo ${lightbox + 1}`}
              className="max-w-full max-h-[85vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((p) =>
                ((p ?? 0) + 1) % MEDIA.length
              );
            }}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-blanco/60 hover:text-oro text-4xl transition-colors"
          >
            &#8250;
          </button>
          <div className="absolute bottom-6 text-blanco/40 text-sm tracking-widest">
            {lightbox + 1} / {MEDIA.length}
          </div>
        </div>
      )}
    </>
  );
}
