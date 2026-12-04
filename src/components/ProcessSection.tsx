import { getContent } from "@/lib/data";
import { ProcessDeck } from "./Process";

/* Loads the editable process copy and hands it to the client deck. */
export async function Process() {
  const p = await getContent("process");
  const steps = p.steps.filter((s) => s.title.trim()).map((s) => ({ ...s, image: s.image?.trim() || undefined }));
  if (!steps.length) return null;
  return <ProcessDeck steps={steps} head={{ eyebrow: p.eyebrow, titleLead: p.titleLead, titleMiddle: p.titleMiddle, titleAccent: p.titleAccent, lead: p.lead }} />;
}
