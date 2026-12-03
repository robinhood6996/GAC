import { Icon } from "@/components/Icon";
import { telHref, whatsappHref } from "@/lib/phone";

/* A phone number with Call and WhatsApp buttons beside it. */
export function PhoneActions({ phone }: { phone: string }) {
  return (
    <span className="adm-phone">
      <span className="num">{phone}</span>
      <a className="adm-btn adm-btn--sm adm-btn--icon" href={telHref(phone)} aria-label={`Call ${phone}`} title="Call">
        <Icon name="phone" size={14} />
      </a>
      <a className="adm-btn adm-btn--sm adm-btn--icon adm-btn--wa" href={whatsappHref(phone)} target="_blank" rel="noreferrer" aria-label={`Open ${phone} in WhatsApp`} title="WhatsApp">
        <Icon name="chat" size={14} />
      </a>
    </span>
  );
}

/* An email address with a button that opens a new message to it. */
export function EmailAction({ email }: { email: string }) {
  return (
    <span className="adm-phone">
      <span>{email}</span>
      <a className="adm-btn adm-btn--sm adm-btn--icon" href={`mailto:${email}`} aria-label={`Email ${email}`} title="Send email">
        <Icon name="mail" size={14} />
      </a>
    </span>
  );
}
