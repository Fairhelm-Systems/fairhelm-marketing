import { SearchLandingPage, searchPageMetadata } from "@/components/site/search-page";

const path = "/school-timetable-software/";
export const metadata = searchPageMetadata(path);

export default function Page() {
  return <SearchLandingPage path={path} />;
}
