"use client";

import { useEffect, useState } from "react";

export default function TypewriterText({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText === text) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayedText === "") {
      timeout = setTimeout(() => setIsDeleting(false), 400);
    } else {
      timeout = setTimeout(
        () => {
          setDisplayedText(
            isDeleting
              ? Array.from(displayedText).slice(0, -1).join("")
              : Array.from(text).slice(
                  0,
                  Array.from(displayedText).length + 1
                ).join("")
          );
        },
        isDeleting ? 30 : 55
      );
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, text]);

  return (
    <span aria-label={text}>
      <span aria-hidden="true">{displayedText}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-brand align-middle md:h-6"
      />
    </span>
  );
}