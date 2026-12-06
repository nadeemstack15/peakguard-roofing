import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/data/services";

/**
 * Service card for grids. Hub-only services (route === null) link to their
 * anchor section on the /services hub.
 */
export function ServiceCard({ service }: { service: Service }) {
  const href = service.route ?? `/services#${service.slug}`;
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link href={href} className="relative block aspect-[16/10] overflow-hidden" aria-label={service.name}>
        <Image
          src={service.heroImage}
          alt={service.heroImageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-navy/90 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-white">
          {service.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-navy">
          <Link href={href} className="hover:text-orange">
            {service.name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
          {service.tagline}
        </p>
        <Link
          href={href}
          className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-orange hover:text-orange-dark"
        >
          Learn more <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
