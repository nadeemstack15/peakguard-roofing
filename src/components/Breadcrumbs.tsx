import Link from "next/link";

export type Crumb = { label: string; href?: string };

/** Accessible breadcrumb trail for inner pages. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden="true" className="text-slate-400">/</span>}
              {isLast || !item.href ? (
                <span aria-current="page" className="font-semibold text-navy">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="text-slate-500 hover:text-orange">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
