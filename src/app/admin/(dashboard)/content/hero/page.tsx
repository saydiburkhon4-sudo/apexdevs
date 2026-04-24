import { getSettings } from "@/lib/content";
import { Button, Card, Field, Input, PageHeader, Textarea } from "@/components/admin/ui";
import { saveHeroAndNav } from "../actions";

export const dynamic = "force-dynamic";

export default async function HeroEditorPage() {
  const s = await getSettings();

  return (
    <div className="max-w-3xl">
      <PageHeader
        title="Hero & Nav"
        description="Top-of-page copy, CTAs, and the scrolling marquee."
      />
      <form action={saveHeroAndNav} className="space-y-6">
        <Card className="space-y-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Nav
          </h2>
          <Field label="CTA button label">
            <Input name="navCtaLabel" defaultValue={s.navCtaLabel} />
          </Field>
        </Card>

        <Card className="space-y-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Hero
          </h2>
          <Field label="Eyebrow">
            <Input name="heroEyebrow" defaultValue={s.heroEyebrow} />
          </Field>
          <Field label="Headline">
            <Textarea
              name="heroHeadline"
              rows={4}
              defaultValue={s.heroHeadline}
              placeholder="Use <em>word</em> to emphasize, and newlines for line breaks."
            />
            <p className="mt-1 text-xs text-zinc-500">
              Supports <code className="rounded bg-zinc-800 px-1">&lt;em&gt;...&lt;/em&gt;</code> for accent-colored words and newlines for line breaks.
            </p>
          </Field>
          <Field label="Subheadline">
            <Textarea name="heroSub" rows={3} defaultValue={s.heroSub} />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Primary button label">
              <Input name="heroPrimaryLabel" defaultValue={s.heroPrimaryLabel} />
            </Field>
            <Field label="Secondary button label">
              <Input name="heroSecondaryLabel" defaultValue={s.heroSecondaryLabel} />
            </Field>
          </div>
        </Card>

        <Card className="space-y-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Marquee
          </h2>
          <Field label="Items (pipe-separated)">
            <Textarea
              name="marqueeItems"
              rows={3}
              defaultValue={s.marqueeItems}
              placeholder="Web Development|Mobile Apps|UI / UX Design"
            />
          </Field>
        </Card>

        <div className="flex justify-end">
          <Button type="submit">Save changes</Button>
        </div>
      </form>
    </div>
  );
}
