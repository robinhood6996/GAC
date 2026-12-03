import { getContent, getFormOptions } from "@/lib/data";
import { ConsultModal } from "./ConsultModal";

/* Loads the popup's copy and the lead form options, then mounts the client dialog. */
export async function ConsultPopup() {
  const [form, options] = await Promise.all([getContent("leadForm"), getFormOptions()]);
  return <ConsultModal title={form.popupTitle} lead={form.popupLead} options={options} />;
}
