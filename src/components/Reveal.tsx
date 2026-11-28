"use client";

import { useEffect, useRef } from "react";

// Fade-in on scroll as progressive enhancement: the markup ships fully visible,
// and only elements still below the fold get hidden until they scroll into view.
export default function Reveal({
  as: Tag = "div",
  delay = 0,
  className = "",
  children,
}: {
  as?: "div" | "article";
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;

    node.dataset.reveal = "pending";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        node.style.transitionDelay = `${delay}s`;
        node.dataset.reveal = "shown";
        observer.disconnect();
        // Drop the stagger delay afterwards so hover effects respond instantly.
        node.addEventListener("transitionend", () => (node.style.transitionDelay = ""), { once: true });
      },
      { rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      delete node.dataset.reveal;
    };
  }, [delay]);

  return (
    <Tag ref={ref} className={`reveal ${className}`}>
      {children}
    </Tag>
  );
}
