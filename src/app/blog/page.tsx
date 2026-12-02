import type { Metadata } from "next";
import Link from "next/link";
import { PostCard, PostCover } from "@/components/Blog";
import { Icon } from "@/components/Icon";
import { Match } from "@/components/Match";
import { PageHero, Shell } from "@/components/Page";
import { formatDate } from "@/lib/blog";
import { getPosts } from "@/lib/data";
import { blogGraph } from "@/lib/schema";

const description = "Study abroad guides from GAC: choosing a university, student visa files, bank solvency, English tests and timelines for students in Bangladesh.";

export const metadata: Metadata = {
  title: "Blog: study abroad guides",
  description,
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", url: "/blog", title: "Study abroad guides | GAC blog", description },
};

export default async function BlogPage() {
  const all = await getPosts();
  const [featured, ...rest] = all;
  return (
    <Shell graph={blogGraph(description, all)}>
      <PageHero
        trail={[["Blog", "/blog"]]}
        title={<>Guides for studying <span className="accent-line">abroad.</span></>}
        lead="Practical answers on admission, visas and funding, written by the GAC counselling team."
      />

      <section aria-label="Latest guides" className="section blog-list">
        <div className="container">
          {featured && (
            <article className="post-feature">
              <PostCover post={featured} size="wide" priority />
              <div className="post-feature__body">
                <p className="post-card__meta">
                  <span className="post-card__latest">Latest guide</span>
                  <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                  <span>{featured.readMins} min read</span>
                </p>
                <h2 className="post-feature__title">
                  <Link href={`/blog/${featured.slug}`} className="post-card__link">{featured.title}</Link>
                </h2>
                <p className="post-card__excerpt">{featured.excerpt}</p>
                <span aria-hidden className="post-card__more">
                  Read the guide
                  <Icon name="right" size={16} />
                </span>
              </div>
            </article>
          )}

          <ul className="post-grid post-grid--page">
            {rest.map((p) => <li key={p.slug}><PostCard post={p} headingLevel={2} /></li>)}
          </ul>
        </div>
      </section>

      <Match source="blog" />
    </Shell>
  );
}
