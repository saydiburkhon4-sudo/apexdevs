import { getStats } from "@/lib/content";
import { Button, Card, Field, Input, PageHeader } from "@/components/admin/ui";
import { createStat, deleteStat, moveStat, updateStat } from "../actions";

export const dynamic = "force-dynamic";

export default async function StatsEditorPage() {
  const stats = await getStats();

  return (
    <div className="max-w-3xl space-y-8">
      <PageHeader title="Stats" description="Numbers shown in the accent band." />

      <div className="space-y-4">
        {stats.map((stat, i) => (
          <Card key={stat.id}>
            <form action={updateStat} className="space-y-4">
              <input type="hidden" name="id" value={stat.id} />
              <div className="grid grid-cols-2 gap-4">
                <Field label="Number">
                  <Input name="number" defaultValue={stat.number} />
                </Field>
                <Field label="Label">
                  <Input name="label" defaultValue={stat.label} />
                </Field>
              </div>
              <div className="flex justify-between">
                <div className="flex gap-2">
                  <MoveBtn id={stat.id} direction="up" disabled={i === 0} />
                  <MoveBtn id={stat.id} direction="down" disabled={i === stats.length - 1} />
                  <DeleteBtn id={stat.id} />
                </div>
                <Button type="submit">Save</Button>
              </div>
            </form>
          </Card>
        ))}
      </div>

      <Card>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-400">
          Add a stat
        </h2>
        <form action={createStat} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Number">
              <Input name="number" placeholder="60+" required />
            </Field>
            <Field label="Label">
              <Input name="label" placeholder="Projects Shipped" required />
            </Field>
          </div>
          <div className="flex justify-end">
            <Button type="submit">Add stat</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

function MoveBtn({ id, direction, disabled }: { id: string; direction: "up" | "down"; disabled: boolean }) {
  return (
    <form action={moveStat}>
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
    <form action={deleteStat}>
      <input type="hidden" name="id" value={id} />
      <Button variant="danger" type="submit">
        Delete
      </Button>
    </form>
  );
}
