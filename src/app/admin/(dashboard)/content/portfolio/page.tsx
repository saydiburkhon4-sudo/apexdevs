import { getPortfolioItems, getSettings } from "@/lib/content";
import { Button, Card, Field, Input, Label, PageHeader } from "@/components/admin/ui";
import { ImageUpload } from "@/components/admin/ImageUpload";
import {
  createPortfolioItem,
  deletePortfolioItem,
  movePortfolioItem,
  savePortfolioHeader,
  updatePortfolioItem,
} from "../actions";

export const dynamic = "force-dynamic";

export default async function PortfolioEditorPage() {
  const [settings, items] = await Promise.all([getSettings(), getPortfolioItems()]);

  return (
    <div className="max-w-3xl space-y-10">
      <PageHeader title="Portfolio" description="Section heading and case-study cards." />

      <form action={savePortfolioHeader}>
        <Card className="space-y-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Section header
          </h2>
          <Field label="Label">
            <Input name="portfolioLabel" defaultValue={settings.portfolioLabel} />
          </Field>
          <Field label="Title">
            <Input name="portfolioTitle" defaultValue={settings.portfolioTitle} />
          </Field>
          <div className="flex justify-end">
            <Button type="submit">Save header</Button>
          </div>
        </Card>
      </form>

      <div className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
          Case studies ({items.length})
        </h2>
        {items.map((item, i) => (
          <Card key={item.id}>
            <form action={updatePortfolioItem} className="space-y-4">
              <input type="hidden" name="id" value={item.id} />
              <Field label="Title">
                <Input name="title" defaultValue={item.title} />
              </Field>
              <Field label="Meta (category · year)">
                <Input name="meta" defaultValue={item.meta} />
              </Field>
              <Field label="Link URL (optional)">
                <Input
                  name="linkUrl"
                  type="url"
                  placeholder="https://vantage.example.com"
                  defaultValue={item.linkUrl ?? ""}
                />
              </Field>
              <div>
                <Label>Preview image</Label>
                <ImageUpload name="imageUrl" defaultValue={item.imageUrl} />
              </div>
              <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-300">
                <input
                  type="checkbox"
                  name="featured"
                  defaultChecked={item.featured}
                  className="h-4 w-4 accent-[#01fefa]"
                />
                Featured (spans full width)
              </label>
              <div className="flex justify-end">
                <Button type="submit">Save</Button>
              </div>
            </form>
            <div className="mt-4 flex gap-2 border-t border-zinc-800 pt-4">
              <MoveBtn id={item.id} direction="up" disabled={i === 0} />
              <MoveBtn id={item.id} direction="down" disabled={i === items.length - 1} />
              <DeleteBtn id={item.id} />
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-400">
          Add a case study
        </h2>
        <form action={createPortfolioItem} className="space-y-4">
          <Field label="Title">
            <Input name="title" placeholder="Vantage — SaaS Dashboard" required />
          </Field>
          <Field label="Meta (category · year)">
            <Input name="meta" placeholder="Web Development · UI/UX Design · 2024" required />
          </Field>
          <Field label="Link URL (optional)">
            <Input name="linkUrl" type="url" placeholder="https://vantage.example.com" />
          </Field>
          <div>
            <Label>Preview image</Label>
            <ImageUpload name="imageUrl" />
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-300">
            <input type="checkbox" name="featured" className="h-4 w-4 accent-[#01fefa]" />
            Featured
          </label>
          <div className="flex justify-end">
            <Button type="submit">Add case study</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

function MoveBtn({ id, direction, disabled }: { id: string; direction: "up" | "down"; disabled: boolean }) {
  return (
    <form action={movePortfolioItem}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="direction" value={direction} />
      <Button variant="secondary" type="submit" disabled={disabled}>
        {direction === "up" ? "↑" : "↓"}
      </Button>
    </form>
  );
}

function DeleteBtn({ id }: { id: string }) {
  return (
    <form action={deletePortfolioItem}>
      <input type="hidden" name="id" value={id} />
      <Button variant="danger" type="submit">
        Delete
      </Button>
    </form>
  );
}
