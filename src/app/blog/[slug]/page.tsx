import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PostCard, PostCover } from "@/components/Blog";
import { Icon } from "@/components/Icon";
import { Match } from "@/components/Match";
import { JsonLd, PageHero, PageSkeleton, Shell } from "@/components/Page";
import { ButtonLink } from "@/components/ui";
import { formatDate, postText, type Block } from "@/lib/blog";
import { getPost, getPosts } from "@/lib/data";
import { postGraph } from "@/lib/schema";

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) return {};
  const path = `/blog/${p.slug}`;
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: path },
    openGraph: { type: "article", url: path, title: p.title, description: p.excerpt, publishedTime: p.date, section: p.category, images: [{ url: p.image.src, alt: p.image.alt }] },
  };
}

const anchor = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function Body({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2": return <h2 key={i} id={anchor(b.text)}>{b.text}</h2>;
          case "ul": return <ul key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ul>;
          case "tip": return (
            <aside key={i} className="prose__tip">
              <Icon name="spark" size={20} />
              <p>{b.text}</p>
            </aside>
          );
          default: return <p key={i}>{b.text}</p>;
        }
      })}
    </>
  );
}

/* Reads the slug inside Suspense so the route's shell can regenerate after admin edits. */
async function PostContent({ params }: Pick<PageProps<"/blog/[slug]">, "params">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const text = postText(post);
  const toc = post.body.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2");
  const related = (await getPosts()).filter((p) => p.slug !== post.slug).sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category)).slice(0, 3);

  return (
    <>
      <JsonLd data={postGraph(post, text.split(/\s+/).length)} />
      <PageHero trail={[["Blog", "/blog"], [post.title, `/blog/${post.slug}`]]} title={post.title} lead={post.excerpt}>
        <p className="post-byline">
          <span className="post-byline__tag">{post.category}</span>
          <span>{post.author}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.readMins} min read</span>
        </p>
      </PageHero>

      <div className="section post-wrap">
        <div className="container grid12 post-layout">
          <article className="prose" aria-labelledby="page-title">
            <figure className="prose__cover">
              <PostCover post={post} size="wide" priority />
              {post.image.credit && (
                <figcaption>
                  Photo: <a href={post.image.credit.url}>{post.image.credit.author}</a> ({post.image.credit.license}), Wikimedia Commons
                </figcaption>
              )}
            </figure>
            <Body blocks={post.body} />
          </article>

          <aside className="post-aside" aria-label="In this guide">
            {toc.length > 0 && (
              <nav className="post-toc" aria-label="Contents">
                <p className="post-toc__title">In this guide</p>
                <ol>
                  {toc.map((h) => <li key={h.text}><a href={`#${anchor(h.text)}`}>{h.text}</a></li>)}
                </ol>
              </nav>
            )}
            <div className="post-cta">
              <p className="post-cta__title">Talk it through with a counsellor.</p>
              <p>Your first consultation is free, in Dhaka or online.</p>
              <ButtonLink consult href="/#match" className="btn--block">Book a free consultation</ButtonLink>
            </div>
            <Link href="/blog" className="post-back">
              <Icon name="left" size={16} />
              All guides
            </Link>
          </aside>
        </div>
      </div>

      <section aria-labelledby="related-title" className="section blog-related">
        <div className="container">
          <h2 id="related-title" className="svc-detail__title">Keep reading.</h2>
          <ul className="post-grid">
            {related.map((p) => <li key={p.slug}><PostCard post={p} /></li>)}
          </ul>
        </div>
      </section>

      <Match source={`blog:${post.slug}`} />
    </>
  );
}

export default function PostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Shell>
      <Suspense fallback={<PageSkeleton />}>
        <PostContent params={params} />
      </Suspense>
    </Shell>
  );
}
