import { SearchLandingPage, searchPageMetadata } from "@/components/site/search-page";
import { publishedSearchPages } from "@/content/published-search-pages";

const prefix = "/aegis/agents/";
type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedSearchPages
    .filter((page) => page.path.startsWith(prefix) && page.path !== prefix)
    .map((page) => ({ slug: page.path.slice(prefix.length, -1).split("/") }));
}

export async function generateMetadata({ params }: Props) {
  return searchPageMetadata(`${prefix}${(await params).slug.join("/")}/`);
}

export default async function Page({ params }: Props) {
  return <SearchLandingPage path={`${prefix}${(await params).slug.join("/")}/`} />;
}
