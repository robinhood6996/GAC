/** Links for a phone number as typed by a student (spaces, dashes, optional +). */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

/**
 * wa.me needs the full international number, digits only.
 * Local Bangladeshi mobiles (01XXXXXXXXX) get the 880 country code; a leading 00 is dropped.
 */
export function whatsappHref(phone: string) {
  let d = phone.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  else if (/^01\d{9}$/.test(d)) d = `88${d}`;
  return `https://wa.me/${d}`;
}
