"use client";

import { useEffect, useState } from "react";

export default function Celebration() {
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [Confetti, setConfetti] = useState(null);

  useEffect(() => {
    function updateViewport() {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    updateViewport();
    window.addEventListener("resize", updateViewport);

    let cancelled = false;
    let idleCallbackId;
    let timeoutId;

    function loadConfetti() {
      import("react-confetti")
        .then(({ default: ConfettiComponent }) => {
          if (!cancelled) setConfetti(() => ConfettiComponent);
        })
        .catch((error) => {
          console.error("Falha ao carregar a animação de confete:", error);
        });
    }

    if (window.requestIdleCallback) {
      idleCallbackId = window.requestIdleCallback(loadConfetti, {
        timeout: 2000,
      });
    } else {
      timeoutId = window.setTimeout(loadConfetti, 1000);
    }

    return () => {
      cancelled = true;
      window.removeEventListener("resize", updateViewport);
      if (idleCallbackId !== undefined) {
        window.cancelIdleCallback?.(idleCallbackId);
      }
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  if (!Confetti || !viewport.width || !viewport.height) return null;

  return (
    <Confetti
      width={viewport.width}
      height={viewport.height}
      numberOfPieces={120}
      recycle={false}
      gravity={0.25}
      style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 10 }}
    />
  );
}
