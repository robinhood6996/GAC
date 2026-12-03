import type { Metadata } from "next";
import Link from "next/link";
import { PostCard, PostCover } from "@/components/Blog";
import { Icon } from "@/components/Icon";
import { Match } from "@/components/Match";
import { PageHero, Shell } from "@/components/Page";
import { formatDate } from "@/lib/blog";
import { getContent, getPosts } from "@/lib/data";
import { blogGraph } from "@/lib/schema";

export async function generateMetadata(): Promise<Metadata> {
  const { blogDescription: description } = await getContent("seo");
  return {
    title: "Blog: study abroad guides",
    description,
    alternates: { canonical: "/blog" },
    openGraph: { type: "website", url: "/blog", title: "Study abroad guides | GAC blog", description },
  };
}

export default async function BlogPage() {
  const [all, pages, seo] = await Promise.all([getPosts(), getContent("pages"), getContent("seo")]);
  const [featured, ...rest] = all;
  return (
    <Shell graph={blogGraph(seo.blogDescription, all)}>
      <PageHero
        trail={[["Blog", "/blog"]]}
        title={<>{pages.blogTitle} <span className="accent-line">{pages.blogAccent}</span></>}
        lead={pages.blogLead}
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
