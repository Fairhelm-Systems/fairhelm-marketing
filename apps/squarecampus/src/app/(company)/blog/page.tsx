import { squarecampusBlogPath } from "@fairhelm/config/urls";
import { blogPostsByDate } from "@fairhelm/squarecampus-content/blog/posts";
import { SectionShell } from "@fairhelm/ui/components/section-shell";
import Link from "next/link";
import { PageSchema } from "@/components/site/page-schema";
import { canonicalUrl, createAlternates, createPageMetadata } from "@/lib/seo";

const path = squarecampusBlogPath();
const title = "School Operations Blog | SquareCampus";
const description = "Practical guides to admissions, fees, attendance, school governance and evaluating school management software in India.";

const baseMetadata = createPageMetadata({ title, description, path });
const alternates = createAlternates(path);
export const metadata = {
  ...baseMetadata,
  alternates: {
    ...alternates,
    types: {
      ...alternates.types,
      "application/rss+xml": canonicalUrl("/blog/feed.xml"),
    },
  },
};

export default function SquareCampusBlog() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageSchema name={title} description={description} path={path} />
      <SectionShell className="pt-12">
        <h1 className="type-display">School operations blog</h1>
        <p className="type-body measure mt-5">SquareCampus writes practical guides for the people who run schools and educational trusts. Explore admission hand-offs, fee reconciliation, attendance, results and parent communication. Each guide gives your team questions to ask and records to check before choosing software or changing a school workflow.</p>
        <a className="mt-4 inline-block underline" href="/blog/feed.xml">Subscribe by RSS</a>
      </SectionShell>
      <SectionShell title="Latest guides">
        <ul className="grid gap-4 md:grid-cols-2">
          {blogPostsByDate.map((post) => (
            <li key={post.slug} className="surface-quiet p-6">
              <time className="type-support" dateTime={post.date}>{post.date}</time>
              <h3 className="type-card-title mt-2"><Link className="underline underline-offset-4" href={squarecampusBlogPath(post.slug)}>{post.title}</Link></h3>
              <p className="type-support mt-3">{post.summary}</p>
            </li>
          ))}
        </ul>
      </SectionShell>
    </main>
  );
}
