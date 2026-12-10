"use client";

import { useEffect, useState } from "react";
import { ArrowUpToLine } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={visible ? 0 : -1}
      className={`
        group fixed bottom-6 right-6 z-50
        flex h-12 w-12 items-center justify-center
        rounded-2xl border border-white/20
        bg-brand/90 text-white
        shadow-lg shadow-brand/20
        backdrop-blur-xl
        transition-all duration-300 ease-out
        hover:-translate-y-1 hover:bg-brand hover:shadow-xl
        focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-brand
        focus-visible:ring-offset-2
        ${
          visible
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-5 scale-75 opacity-0"
        }
      `}
    >
      <ArrowUpToLine
        size={23}
        strokeWidth={2.2}
        className="transition-transform duration-300 group-hover:-translate-y-1"
      />
    </button>
  );
}