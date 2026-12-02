import Image from "next/image";
import Link from "next/link";
import { formatDate, type Post } from "@/lib/blog";
import { getPosts } from "@/lib/data";
import { Icon } from "./Icon";

/* A post's cover: the photo under a navy shade, with the post's icon tile and category on top. */
export function PostCover({ post, size = "card", priority = false }: { post: Post; size?: "card" | "wide"; priority?: boolean }) {
  return (
    <div className={`post-cover post-cover--${size}`}>
      <Image
        src={post.image.src}
        alt={size === "wide" ? post.image.alt : ""}
        fill
        priority={priority}
        sizes={size === "wide" ? "(min-width: 64rem) 66vw, 100vw" : "(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw"}
        style={{ objectFit: "cover", objectPosition: post.image.position ?? "50% 50%" }}
      />
      <span aria-hidden className="post-cover__icon"><Icon name={post.icon} size={size === "wide" ? 40 : 28} /></span>
      <span aria-hidden className="post-cover__tag">{post.category}</span>
    </div>
  );
}

export function PostCard({ post, headingLevel = 3 }: { post: Post; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="post-card">
      <PostCover post={post} />
      <div className="post-card__body">
        <p className="post-card__meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.readMins} min read</span>
        </p>
        <H className="post-card__title">
          <Link href={`/blog/${post.slug}`} className="post-card__link">{post.title}</Link>
        </H>
        <p className="post-card__excerpt">{post.excerpt}</p>
        <span aria-hidden className="post-card__more">
          Read the guide
          <Icon name="right" size={16} />
        </span>
      </div>
    </article>
  );
}

/* Home-page section: the three newest guides. */
export async function BlogSection() {
  const list = (await getPosts()).slice(0, 3);
  return (
    <section id="blog" aria-labelledby="blog-title" className="section blog-home">
      <div className="container grid12 blog-home__grid">
        <div className="blog-home__head">
          <h2 id="blog-title">Guides for studying abroad.</h2>
          <p className="lead">Practical answers on admission, visas and funding, from the GAC counselling team.</p>
          <Link href="/blog" className="btn btn--quiet">
            All guides
            <Icon name="right" size={18} />
          </Link>
        </div>
        <ul className="post-grid">
          {list.map((p) => <li key={p.slug}><PostCard post={p} /></li>)}
        </ul>
      </div>
    </section>
  );
}
