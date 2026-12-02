import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { PostEditor } from "@/components/admin/PostEditor";
import { PageHead, Panel } from "@/components/admin/ui";
import { deletePost } from "@/lib/admin/content-actions";
import { mediaLibrary } from "@/lib/admin/media";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import type { Block, Post } from "@/lib/types";

export const metadata: Metadata = { title: "Edit post" };

export default async function EditPostPage({ params, searchParams }: PageProps<"/admin/posts/[id]">) {
  await requireUser();
  const { id } = await params;
  const created = (await searchParams).created;
  const [post, library] = await Promise.all([db.post.findUnique({ where: { id } }), mediaLibrary()]);
  if (!post) notFound();
  return (
    <>
      <PageHead title={post.title} crumbs={[["Blog posts", "/admin/posts"]]} description={`/blog/${post.slug}`} />
      {created && <p className="adm-alert" data-kind="ok">Post created.</p>}
      <PostEditor
        library={library}
        post={{ id: post.id, slug: post.slug, title: post.title, excerpt: post.excerpt, category: post.category, icon: post.icon, author: post.author, status: post.status, image: post.image as Post["image"], body: post.body as Block[] }}
      />
      <Panel title="Delete post">
        <form action={deletePost.bind(null, post.id)}>
          <ConfirmButton message={`Delete "${post.title}"? This cannot be undone.`}>Delete post</ConfirmButton>
        </form>
      </Panel>
    </>
  );
}
