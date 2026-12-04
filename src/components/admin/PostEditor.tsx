import { blocksToText } from "@/lib/admin/blocks";
import { savePost } from "@/lib/admin/content-actions";
import type { Block, Post } from "@/lib/types";
import { ICON_CHOICES } from "@/lib/types";
import { AdminForm } from "./AdminForm";
import { MediaPicker, type MediaItem } from "./MediaPicker";
import { Field, Panel } from "./ui";

type Editable = {
  id: string | null;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  icon: string;
  author: string;
  status: "DRAFT" | "PUBLISHED";
  image: Post["image"];
  body: Block[];
};

const CATEGORIES = ["Admissions", "Visa", "Finance", "Destinations", "Preparation"];

export function PostEditor({ post, library }: { post: Editable; library: MediaItem[] }) {
  return (
    <AdminForm action={savePost.bind(null, post.id)} submitLabel={post.id ? "Save post" : "Create post"}
      aside={post.id && post.status === "PUBLISHED" ? <a className="adm-btn" href={`/blog/${post.slug}`} target="_blank" rel="noreferrer">View on site</a> : undefined}>
      <div className="adm-grid-2">
        <div className="adm-form">
          <Panel title="Article">
            <div className="adm-fields">
              <Field label="Title"><input className="adm-input" name="title" defaultValue={post.title} required maxLength={200} /></Field>
              <Field label="Summary" hint="One or two sentences. Shown on cards and in search results."><textarea className="adm-textarea" name="excerpt" defaultValue={post.excerpt} rows={2} maxLength={400} /></Field>
              <Field label="Body" hint="Blank line between paragraphs. ## starts a heading, - starts a list item, > makes a highlighted tip.">
                <textarea className="adm-textarea adm-textarea--tall" name="body" defaultValue={blocksToText(post.body)} />
              </Field>
            </div>
          </Panel>
          <Panel title="Cover image">
            <div className="adm-fields adm-fields--2">
              <MediaPicker name="image" value={post.image.src} library={library} />
              <Field label="Describe the image" hint="For screen readers and search." wide><input className="adm-input" name="imageAlt" defaultValue={post.image.alt} maxLength={300} /></Field>
              <Field label="Photo credit (author)" hint="Leave empty for your own photos."><input className="adm-input" name="creditAuthor" defaultValue={post.image.credit?.author ?? ""} /></Field>
              <Field label="Credit licence"><input className="adm-input" name="creditLicense" defaultValue={post.image.credit?.license ?? ""} placeholder="CC BY-SA 4.0" /></Field>
              <Field label="Credit link" wide><input className="adm-input" name="creditUrl" type="url" defaultValue={post.image.credit?.url ?? ""} /></Field>
            </div>
          </Panel>
        </div>
        <Panel title="Publishing">
          <div className="adm-fields">
            <Field label="Status">
              <select className="adm-select" name="status" defaultValue={post.status}>
                <option value="DRAFT">Draft (hidden)</option>
                <option value="PUBLISHED">Published (live)</option>
              </select>
            </Field>
            <Field label="URL" hint="Letters, numbers and dashes. Leave empty to use the title.">
              <input className="adm-input" name="slug" defaultValue={post.slug} placeholder="how-to-choose-a-university" />
            </Field>
            <Field label="Category">
              <select className="adm-select" name="category" defaultValue={post.category || "Admissions"}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Icon on the cover">
              <select className="adm-select" name="icon" defaultValue={post.icon}>
                {ICON_CHOICES.map((i) => <option key={i}>{i}</option>)}
              </select>
            </Field>
            <Field label="Author"><input className="adm-input" name="author" defaultValue={post.author} /></Field>
          </div>
        </Panel>
      </div>
    </AdminForm>
  );
}
