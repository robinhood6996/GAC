import type { Metadata } from "next";
import { PostEditor } from "@/components/admin/PostEditor";
import { PageHead } from "@/components/admin/ui";
import { mediaLibrary } from "@/lib/admin/media";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "New post" };

export default async function NewPostPage() {
  await requireUser();
  const library = await mediaLibrary();
  return (
    <>
      <PageHead title="New post" crumbs={[["Blog posts", "/admin/posts"]]} description="Saved as a draft until you choose Published." />
      <PostEditor
        library={library}
        post={{ id: null, slug: "", title: "", excerpt: "", category: "Admissions", icon: "file", author: "GAC counselling team", status: "DRAFT", image: { src: "", alt: "" }, body: [] }}
      />
    </>
  );
}
