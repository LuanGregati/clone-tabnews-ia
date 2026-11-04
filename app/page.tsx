"use client";

import { useEffect, useRef, useState } from "react";

const EDGE_PADDING = 16;
const TRIGGER_DISTANCE = 110;
const MIN_CURSOR_DISTANCE = 220;
const PIZZA_GAP = 16;

export default function Home() {
  const snackRef = useRef<HTMLButtonElement>(null);
  const pizzaRef = useRef<HTMLButtonElement>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const snackBtn = snackRef.current;
    const pizzaBtn = pizzaRef.current;
    if (!snackBtn || !pizzaBtn) return;

    let base = { left: 0, top: 0, width: 0, height: 0 };
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;

    function measureBase() {
      const currentTransform = snackBtn!.style.transform;
      snackBtn!.style.transform = "none";
      const rect = snackBtn!.getBoundingClientRect();
      snackBtn!.style.transform = currentTransform;
      base = {
        left: rect.left + window.scrollX,
        top: rect.top + window.scrollY,
        width: rect.width,
        height: rect.height,
      };
    }

    function distanceToRect(x: number, y: number, rect: DOMRect) {
      const dx = Math.max(rect.left - x, 0, x - rect.right);
      const dy = Math.max(rect.top - y, 0, y - rect.bottom);
      return Math.hypot(dx, dy);
    }

    function rectsOverlap(
      a: { left: number; top: number; width: number; height: number },
      b: { left: number; right: number; top: number; bottom: number },
      gap: number,
    ) {
      return (
        a.left < b.right + gap &&
        a.left + a.width > b.left - gap &&
        a.top < b.bottom + gap &&
        a.top + a.height > b.top - gap
      );
    }

    function escapeFrom(pointerX: number, pointerY: number) {
      const width = base.width;
      const height = base.height;
      const viewportWidth = document.documentElement.clientWidth;
      const viewportHeight = window.innerHeight;
      const scrollX = window.scrollX;
      const scrollY = window.scrollY;

      const maxX = Math.max(EDGE_PADDING, viewportWidth - width - EDGE_PADDING);
      const maxY = Math.max(EDGE_PADDING, viewportHeight - height - EDGE_PADDING);

      const pointerDocX = pointerX + scrollX;
      const pointerDocY = pointerY + scrollY;

      const pizzaRect = pizzaBtn!.getBoundingClientRect();
      const pizzaDocRect = {
        left: pizzaRect.left + scrollX,
        right: pizzaRect.right + scrollX,
        top: pizzaRect.top + scrollY,
        bottom: pizzaRect.bottom + scrollY,
      };

      let targetX = EDGE_PADDING;
      let targetY = EDGE_PADDING;
      let found = false;

      for (let attempt = 0; attempt < 80; attempt++) {
        const x = EDGE_PADDING + Math.random() * (maxX - EDGE_PADDING);
        const y = EDGE_PADDING + Math.random() * (maxY - EDGE_PADDING);
        const centerX = x + width / 2;
        const centerY = y + height / 2;

        if (Math.hypot(centerX - pointerDocX, centerY - pointerDocY) < MIN_CURSOR_DISTANCE) {
          continue;
        }

        const candidate = { left: x, top: y, width, height };
        if (rectsOverlap(candidate, pizzaDocRect, PIZZA_GAP)) {
          continue;
        }

        targetX = x;
        targetY = y;
        found = true;
        break;
      }

      if (!found) {
        const corners = [
          { x: EDGE_PADDING, y: EDGE_PADDING },
          { x: maxX, y: EDGE_PADDING },
          { x: EDGE_PADDING, y: maxY },
          { x: maxX, y: maxY },
        ];

        let best = corners[0];
        let bestDistance = -1;

        for (const corner of corners) {
          const distance = Math.hypot(
            corner.x + width / 2 - pointerDocX,
            corner.y + height / 2 - pointerDocY,
          );
          if (distance > bestDistance) {
            bestDistance = distance;
            best = corner;
          }
        }

        targetX = best.x;
        targetY = best.y;
      }

      const translateX = targetX - base.left;
      const translateY = targetY - base.top;
      const rotation = (Math.random() * 16 - 8).toFixed(1);

      snackBtn!.classList.add("escaped");
      snackBtn!.style.transform = `translate(${translateX}px, ${translateY}px) rotate(${rotation}deg)`;
    }

    function centerEscape() {
      const rect = snackBtn!.getBoundingClientRect();
      escapeFrom(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType === "touch") return;

      const rect = snackBtn!.getBoundingClientRect();
      if (distanceToRect(event.clientX, event.clientY, rect) < TRIGGER_DISTANCE) {
        escapeFrom(event.clientX, event.clientY);
      }
    }

    function handleSnackPointerEnter(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      escapeFrom(event.clientX, event.clientY);
    }

    function handleSnackPointerDown(event: PointerEvent) {
      event.preventDefault();
      escapeFrom(event.clientX, event.clientY);
    }

    function handleSnackClick(event: MouseEvent) {
      event.preventDefault();
      centerEscape();
    }

    function handlePizzaClick() {
      setMessage("");
      requestAnimationFrame(() => setMessage("Sabia que você ia querer pizza 😄🎉"));
    }

    function handleResize() {
      snackBtn!.style.transform = "none";
      snackBtn!.classList.remove("escaped");
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(measureBase, 150);
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    snackBtn.addEventListener("pointerenter", handleSnackPointerEnter);
    snackBtn.addEventListener("pointerdown", handleSnackPointerDown);
    snackBtn.addEventListener("click", handleSnackClick);
    pizzaBtn.addEventListener("click", handlePizzaClick);
    window.addEventListener("resize", handleResize);

    measureBase();
    document.fonts.ready.then(measureBase);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      snackBtn.removeEventListener("pointerenter", handleSnackPointerEnter);
      snackBtn.removeEventListener("pointerdown", handleSnackPointerDown);
      snackBtn.removeEventListener("click", handleSnackClick);
      pizzaBtn.removeEventListener("click", handlePizzaClick);
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  return (
    <main className="card">
      <h1>🤔 Vamos pedir lanche ou pizza hoje?</h1>

      <div className="actions">
        <button type="button" className="btn btn-snack" ref={snackRef}>
          🍔 Lanche
        </button>
        <button type="button" className="btn btn-pizza" ref={pizzaRef}>
          🍕 Pizza
        </button>
      </div>

      <p className={`message${message ? " show" : ""}`} role="status" aria-live="polite">
        {message}
      </p>
    </main>
  );
}
