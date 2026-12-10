import { getContact, getContent, getFormOptions } from "@/lib/data";
import { whatsappHref } from "@/lib/phone";
import { ConsultModal } from "./ConsultModal";
import { WhatsAppFab } from "./WhatsAppFab";

/* Loads the popup's copy and the lead form options, then mounts the client dialog and the WhatsApp button. */
export async function ConsultPopup() {
  const [form, options, contact] = await Promise.all([getContent("leadForm"), getFormOptions(), getContact()]);
  return (
    <>
      <WhatsAppFab href={whatsappHref(contact.whatsapp)} />
      <ConsultModal title={form.popupTitle} lead={form.popupLead} options={options} />
    </>
  );
}
