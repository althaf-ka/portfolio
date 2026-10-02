"use client";

import { useEffect, useRef, useState } from "react";

// The resume is A4: PDF points convert to CSS pixels at 96 / 72.
const pageWidth = 595.276 * (96 / 72);

export function ResumePreview({ src }: { src: string }) {
  const container = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<number | null>(null);

  useEffect(() => {
    const element = container.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      // Reserve room for the native scrollbar and a narrow page margin.
      setZoom(Math.max(10, Math.floor(((entry.contentRect.width - 28) / pageWidth) * 100)));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className="h-[78svh] min-h-[500px] w-full sm:min-h-[760px]">
      {zoom !== null && (
        <iframe
          src={`${src}#zoom=${zoom}&toolbar=0&navpanes=0`}
          title="Althaf K.A resume"
          className="block h-full w-full border-0"
        />
      )}
    </div>
  );
}
