import { Download, ExternalLink } from "lucide-react";
import { profile } from "../content/site";
import CvPdfViewer from "./CvPdfViewer";
import { Reveal } from "./primitives";

export default function CV() {
  return (
    <section id="cv" className="section-anchor py-16 sm:py-20 md:py-24">
      <div className="site-shell">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate">
                Curriculum Vitae
              </p>
              <h1 className="mt-2 font-serif text-3xl tracking-[-0.02em] text-ink md:text-4xl">
                CV
              </h1>
              <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-slate">
                Preview below is rendered in the page (works even when the
                browser would otherwise download PDFs). You can also open or
                download the file.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={profile.cv}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-ink shadow-soft transition hover:bg-primary/10"
              >
                <ExternalLink size={16} /> Open PDF
              </a>
              <a
                href={profile.cv}
                download="Yanqing_Liu_CV.pdf"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary-deep px-5 py-2.5 text-sm font-medium text-white shadow-soft transition hover:bg-primary"
              >
                <Download size={16} /> Download PDF
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-8">
          <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-soft">
            <div className="cv-embed overflow-y-auto bg-[#f3f5f7] p-3 sm:p-5">
              <CvPdfViewer src={profile.cv} title={`${profile.name} CV`} />
            </div>
          </div>
          <p className="mt-3 text-center font-mono text-[11px] text-slate/70">
            If anything looks off, use Open PDF or Download PDF above.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
