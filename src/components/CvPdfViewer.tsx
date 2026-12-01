import { useEffect, useRef, useState } from "react";
import * as pdfjs from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker;

type CvPdfViewerProps = {
  src: string;
  title: string;
};

/**
 * Renders the CV with pdf.js so browsers that download PDFs in <iframe>
 * still show an on-page preview. Uses devicePixelRatio for Retina sharpness.
 */
export default function CvPdfViewer({ src, title }: CvPdfViewerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");

  useEffect(() => {
    let cancelled = false;
    const root = rootRef.current;
    const host = hostRef.current;
    if (!root || !host) return;

    host.replaceChildren();
    setStatus("loading");

    (async () => {
      try {
        const loadingTask = pdfjs.getDocument({
          url: src,
          withCredentials: false,
        });
        const pdf = await loadingTask.promise;
        if (cancelled) return;

        // Measure the visible shell, never a visually-hidden host.
        const measured =
          root.clientWidth ||
          root.parentElement?.clientWidth ||
          720;
        const cssWidth = Math.min(Math.max(measured, 320), 900);
        const outputScale = Math.min(window.devicePixelRatio || 1, 3);

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
          const page = await pdf.getPage(pageNum);
          if (cancelled) return;

          const unscaled = page.getViewport({ scale: 1 });
          const cssScale = cssWidth / unscaled.width;
          const viewport = page.getViewport({ scale: cssScale });

          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(viewport.width * outputScale);
          canvas.height = Math.floor(viewport.height * outputScale);
          canvas.style.width = `${Math.floor(viewport.width)}px`;
          canvas.style.height = `${Math.floor(viewport.height)}px`;
          canvas.className = "cv-pdf-page";
          canvas.setAttribute("role", "img");
          canvas.setAttribute("aria-label", `${title}, page ${pageNum}`);

          const ctx = canvas.getContext("2d");
          if (!ctx) throw new Error("Canvas unsupported");

          const transform =
            outputScale !== 1
              ? ([outputScale, 0, 0, outputScale, 0, 0] as [
                  number,
                  number,
                  number,
                  number,
                  number,
                  number,
                ])
              : undefined;

          await page.render({
            canvasContext: ctx,
            viewport,
            transform,
          }).promise;
          if (cancelled) return;
          host.appendChild(canvas);
        }

        setStatus("ok");
      } catch {
        if (!cancelled) setStatus("error");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [src, title]);

  return (
    <div ref={rootRef} className="cv-pdf-viewer" aria-busy={status === "loading"}>
      {status === "loading" && (
        <div className="cv-pdf-viewer__state" aria-live="polite">
          Loading CV preview…
        </div>
      )}
      {status === "error" && (
        <div className="cv-pdf-viewer__state cv-pdf-viewer__state--error">
          <p>Preview could not be rendered in this browser.</p>
          <p className="mt-2">
            <a
              href={src}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-primary-deep underline-offset-2 hover:underline"
            >
              Open the PDF in a new tab
            </a>
          </p>
        </div>
      )}
      <div
        ref={hostRef}
        className="cv-pdf-viewer__pages"
        hidden={status !== "ok"}
      />
    </div>
  );
}
