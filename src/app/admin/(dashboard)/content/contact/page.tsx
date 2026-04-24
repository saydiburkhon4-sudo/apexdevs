import { getSettings } from "@/lib/content";
import { Button, Card, Field, Input, PageHeader, Textarea } from "@/components/admin/ui";
import { saveContactAndFooter } from "../actions";

export const dynamic = "force-dynamic";

export default async function ContactFooterPage() {
  const s = await getSettings();

  return (
    <div className="max-w-3xl">
      <PageHeader title="Contact & Footer" description="End-of-page copy." />
      <form action={saveContactAndFooter} className="space-y-6">
        <Card className="space-y-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Contact section
          </h2>
          <Field label="Label">
            <Input name="contactLabel" defaultValue={s.contactLabel} />
          </Field>
          <Field label="Title">
            <Textarea name="contactTitle" rows={2} defaultValue={s.contactTitle} />
            <p className="mt-1 text-xs text-zinc-500">
              Supports <code className="rounded bg-zinc-800 px-1">&lt;em&gt;</code> and newlines.
            </p>
          </Field>
          <Field label="Subheadline">
            <Textarea name="contactSub" rows={2} defaultValue={s.contactSub} />
          </Field>
        </Card>

        <Card className="space-y-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Footer
          </h2>
          <Field label="Copyright / footer line">
            <Input name="footerCopy" defaultValue={s.footerCopy} />
          </Field>
        </Card>

        <div className="flex justify-end">
          <Button type="submit">Save changes</Button>
        </div>
      </form>
    </div>
  );
}
