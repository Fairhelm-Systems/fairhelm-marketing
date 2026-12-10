import { SearchLandingPage, searchPageMetadata } from "@/components/site/search-page";

const path = "/hi/";
export const metadata = searchPageMetadata(path);

export default function Page() {
  return <SearchLandingPage path={path} />;
}
