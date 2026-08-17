"use client";

import { useEffect, useRef, useState } from "react";

export default function Contador({ fin, duracion = 2000, sufijo = "" }: { fin: number; duracion?: number; sufijo?: string }) {
  const [valor, setValor] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const animate = (now: number) => {
            const progress = Math.min((now - startTime) / duracion, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValor(Math.floor(eased * fin));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
          observer.unobserve(el);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [fin, duracion]);

  return <span ref={ref}>{valor.toLocaleString()}{sufijo}</span>;
}
