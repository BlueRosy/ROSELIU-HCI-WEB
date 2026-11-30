import { publications } from "../content/site";
import { StatusBadge } from "./primitives";

/** Compact pubs list for About — keeps author-curated order from site.ts. */
export default function CompactPublications() {
  return (
    <section className="compact-pubs" aria-labelledby="compact-pubs-heading">
      <h2
        id="compact-pubs-heading"
        className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate"
      >
        Publications & presentations
      </h2>
      <ul className="mt-4 divide-y divide-border/70">
        {publications.map((pub) => (
          <li key={pub.title} className="py-3.5 first:pt-0">
            <p className="text-[13.5px] font-medium leading-snug text-ink sm:text-[14px]">
              {pub.title}
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-slate">
              {pub.authors}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-[12px] font-medium text-primary-deep">
                {pub.venue}
              </span>
              <StatusBadge status={pub.status} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
