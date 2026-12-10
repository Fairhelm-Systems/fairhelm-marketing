import { SearchLandingPage, searchPageMetadata } from "@/components/site/search-page";

const path = "/ai-for-schools/";
export const metadata = searchPageMetadata(path);

export default function Page() {
  return <SearchLandingPage path={path} />;
}
