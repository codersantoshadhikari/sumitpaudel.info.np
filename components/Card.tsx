"use client";

import type { MouseEvent, ReactNode } from "react";

/** Glass card with the spotlight that follows the mouse. */
export default function Card({
  icon,
  title,
  children,
  tag,
}: {
  icon: string;
  title: string;
  children: ReactNode;
  tag?: string;
}) {
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <article className="card" data-reveal onMouseMove={onMove}>
      <div className="card__icon">{icon}</div>
      <h3>{title}</h3>
      <p>{children}</p>
      {tag && <span className="card__tag">{tag}</span>}
    </article>
  );
}
