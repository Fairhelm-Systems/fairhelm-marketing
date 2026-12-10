import { SQUARECAMPUS_ORIGIN, squarecampusBlogPath } from "@fairhelm/config/urls";
import { blogPosts } from "@fairhelm/squarecampus-content/blog/posts";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: "SquareCampus article moved",
    robots: { index: false, follow: true },
    alternates: { canonical: SQUARECAMPUS_ORIGIN + squarecampusBlogPath(slug) },
  };
}

export default async function LegacyArticle({ params }: Props) {
  const { slug } = await params;
  return (
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="type-page-title">This SquareCampus article has moved</h1>
      <p className="type-body mt-5">
        <a className="underline" href={SQUARECAMPUS_ORIGIN + squarecampusBlogPath(slug)}>Read the article on SquareCampus</a>
      </p>
    </main>
  );
}
