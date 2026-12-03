import type { Metadata } from "next";
import { AdminForm } from "@/components/admin/AdminForm";
import { RowsField } from "@/components/admin/RowsField";
import { Field, PageHead, Panel } from "@/components/admin/ui";
import { saveSettings } from "@/lib/admin/content-actions";
import { requireUser } from "@/lib/auth";
import { getSettings, getStats } from "@/lib/data";
import { mailConfigured } from "@/lib/mail";

export const metadata: Metadata = { title: "Site settings" };

export default async function SettingsPage() {
  await requireUser();
  const [s, stats] = await Promise.all([getSettings(), getStats()]);
  return (
    <>
      <PageHead title="Site settings" description="Contact details, office address, the intake, figures and who gets new-lead emails." />
      {!mailConfigured() && (
        <p className="adm-alert" data-kind="warn">Email is not sending yet. Add RESEND_API_KEY and MAIL_FROM to the server environment, then redeploy.</p>
      )}
      <AdminForm action={saveSettings} submitLabel="Save settings">
        <div className="adm-grid-2">
          <div className="adm-form">
            <Panel title="Contact details" description="Shown in the header, footer and search results. Empty fields show placeholders on the site and are left out of search data.">
              <div className="adm-fields adm-fields--2">
                <Field label="Phone"><input className="adm-input" name="phone" defaultValue={s.phone} placeholder="+880 1XXX-XXXXXX" /></Field>
                <Field label="WhatsApp number" hint="Digits with country code, e.g. 8801711000000."><input className="adm-input" name="whatsapp" defaultValue={s.whatsapp} inputMode="numeric" /></Field>
                <Field label="Email"><input className="adm-input" name="email" type="email" defaultValue={s.email} /></Field>
              </div>
            </Panel>
            <Panel title="Office address" description="Shown in the header and footer and given to search engines. Empty parts are left out.">
              <div className="adm-fields adm-fields--2">
                <Field label="Street address" wide><input className="adm-input" name="streetAddress" defaultValue={s.streetAddress} placeholder="House 00, Road 00, Gulshan 1" /></Field>
                <Field label="City"><input className="adm-input" name="city" defaultValue={s.city} placeholder="Dhaka" /></Field>
                <Field label="Postcode"><input className="adm-input" name="postalCode" defaultValue={s.postalCode} placeholder="1212" /></Field>
                <Field label="Region" hint="For search engines only, e.g. Dhaka Division."><input className="adm-input" name="region" defaultValue={s.region} /></Field>
                <Field label="Country"><input className="adm-input" name="country" defaultValue={s.country} placeholder="Bangladesh" /></Field>
                <Field label="Country code" hint="Two letters for search engines, e.g. BD."><input className="adm-input" name="countryCode" defaultValue={s.countryCode} maxLength={2} /></Field>
                <Field label="Latitude" hint="Optional. From Google Maps: right-click the office, copy the first number."><input className="adm-input" name="latitude" defaultValue={s.latitude} inputMode="decimal" placeholder="23.7461" /></Field>
                <Field label="Longitude" hint="Optional. The second number."><input className="adm-input" name="longitude" defaultValue={s.longitude} inputMode="decimal" placeholder="90.3742" /></Field>
              </div>
            </Panel>
            <Panel title="Hours, intake and social profiles">
              <div className="adm-fields adm-fields--2">
                <Field label="Opening hours" hint="As visitors read it, e.g. Saturday to Thursday, 10am to 7pm."><input className="adm-input" name="openingHoursLabel" defaultValue={s.openingHoursLabel} /></Field>
                <Field label="Opening hours for search engines" hint="Day codes and 24-hour times, e.g. Sa-Th 10:00-19:00. Keep it matching the line above."><input className="adm-input" name="openingHours" defaultValue={s.openingHours} placeholder="Sa-Th 10:00-19:00" /></Field>
                <Field label="Next intake" hint="The hero chip: Admissions open for ..."><input className="adm-input" name="nextIntake" defaultValue={s.nextIntake} /></Field>
                <Field label="Social profiles" hint="One full URL per line (Facebook, LinkedIn, Google Business Profile)." wide>
                  <textarea className="adm-textarea" name="sameAs" rows={3} defaultValue={s.sameAs.join("\n")} />
                </Field>
              </div>
            </Panel>
            <Panel title="Figures" description="The hero and destinations figures. Only publish numbers you can stand behind.">
              <RowsField name="stats" label="Figures" max={4} columns={[{ key: "value", label: "Figure" }, { key: "label", label: "Label" }]}
                initial={stats.map((x) => ({ value: x.value, label: x.label }))} addLabel="Add figure" />
            </Panel>
          </div>
          <Panel title="New-lead emails" description="Everyone here gets an email for each consultation request.">
            <Field label="Send to" hint="One email per line.">
              <textarea className="adm-textarea" name="notifyEmails" rows={4} defaultValue={s.notifyEmails.join("\n")} />
            </Field>
          </Panel>
        </div>
      </AdminForm>
    </>
  );
}
