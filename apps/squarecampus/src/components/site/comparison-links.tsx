import Link from "next/link";
import { comparisons } from "@/content/comparisons";

export function ComparisonLinks({ generic = false }: { generic?: boolean }) {
  return (
    <nav aria-label="Compare school software" className="mx-auto max-w-6xl px-6 py-8">
      <h2 className="type-card-title">Compare school software</h2>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
        {comparisons.map((comparison) => (
          <li key={comparison.slug}>
            <Link className="underline underline-offset-4" href={`/compare/${comparison.slug}/`}>
              {generic ? comparison.intentLabel : `SquareCampus vs ${comparison.competitor}`}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
