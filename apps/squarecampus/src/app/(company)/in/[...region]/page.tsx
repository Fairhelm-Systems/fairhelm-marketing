import { SearchLandingPage, searchPageMetadata } from "@/components/site/search-page";
import { publishedSearchPages } from "@/content/published-search-pages";

const prefix = "/in/";
type Props = { params: Promise<{ region: string[] }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedSearchPages
    .filter((page) => page.path.startsWith(prefix) && page.path !== prefix)
    .map((page) => ({ region: page.path.slice(prefix.length, -1).split("/") }));
}

export async function generateMetadata({ params }: Props) {
  return searchPageMetadata(`${prefix}${(await params).region.join("/")}/`);
}

export default async function Page({ params }: Props) {
  return <SearchLandingPage path={`${prefix}${(await params).region.join("/")}/`} />;
}
