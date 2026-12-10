import { SearchLandingPage, searchPageMetadata } from "@/components/site/search-page";

const path = "/report-card-software/";
export const metadata = searchPageMetadata(path);

export default function Page() {
  return <SearchLandingPage path={path} />;
}
