import { getServices, getSettings } from "@/lib/content";
import { SERVICE_ICON_KEYS } from "@/lib/icons";
import { Button, Card, Field, Input, PageHeader, Textarea } from "@/components/admin/ui";
import {
  createService,
  deleteService,
  moveService,
  saveServicesHeader,
  updateService,
} from "../actions";

export const dynamic = "force-dynamic";

export default async function ServicesEditorPage() {
  const [settings, services] = await Promise.all([getSettings(), getServices()]);

  return (
    <div className="max-w-3xl space-y-10">
      <PageHeader
        title="Services"
        description="Section heading plus the card grid."
      />

      <form action={saveServicesHeader} className="space-y-5">
        <Card className="space-y-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Section header
          </h2>
          <Field label="Label">
            <Input name="servicesLabel" defaultValue={settings.servicesLabel} />
          </Field>
          <Field label="Title">
            <Textarea name="servicesTitle" rows={2} defaultValue={settings.servicesTitle} />
            <p className="mt-1 text-xs text-zinc-500">Newlines for line breaks.</p>
          </Field>
          <Field label="Description">
            <Textarea name="servicesDesc" rows={3} defaultValue={settings.servicesDesc} />
          </Field>
          <div className="flex justify-end">
            <Button type="submit">Save header</Button>
          </div>
        </Card>
      </form>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Service cards ({services.length})
          </h2>
        </div>

        <div className="space-y-4">
          {services.map((svc, i) => (
            <Card key={svc.id}>
              <form action={updateService} className="space-y-4">
                <input type="hidden" name="id" value={svc.id} />
                <div className="grid grid-cols-3 gap-4">
                  <Field label="Number">
                    <Input name="number" defaultValue={svc.number} />
                  </Field>
                  <Field label="Icon">
                    <select
                      name="iconKey"
                      defaultValue={svc.iconKey}
                      className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2.5 text-sm text-white outline-none focus:border-[#01fefa]"
                    >
                      {SERVICE_ICON_KEYS.map((k) => (
                        <option key={k} value={k}>
                          {k}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Name">
                    <Input name="name" defaultValue={svc.name} />
                  </Field>
                </div>
                <Field label="Description">
                  <Textarea name="description" rows={2} defaultValue={svc.description} />
                </Field>
                <Field label="Tags (pipe-separated)">
                  <Input name="tags" defaultValue={svc.tags} />
                </Field>
                <div className="flex justify-between">
                  <div className="flex gap-2">
                    <MoveButton id={svc.id} direction="up" disabled={i === 0} />
                    <MoveButton
                      id={svc.id}
                      direction="down"
                      disabled={i === services.length - 1}
                    />
                    <DeleteButton id={svc.id} />
                  </div>
                  <Button type="submit">Save</Button>
                </div>
              </form>
            </Card>
          ))}
        </div>
      </div>

      <Card>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-400">
          Add a service
        </h2>
        <form action={createService} className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <Field label="Number">
              <Input name="number" placeholder="01" />
            </Field>
            <Field label="Icon">
              <select
                name="iconKey"
                defaultValue="web"
                className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2.5 text-sm text-white outline-none focus:border-[#01fefa]"
              >
                {SERVICE_ICON_KEYS.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Name">
              <Input name="name" required />
            </Field>
          </div>
          <Field label="Description">
            <Textarea name="description" rows={2} required />
          </Field>
          <Field label="Tags (pipe-separated)">
            <Input name="tags" placeholder="React|Next.js|Node.js" />
          </Field>
          <div className="flex justify-end">
            <Button type="submit">Add service</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

function MoveButton({
  id,
  direction,
  disabled,
}: {
  id: string;
  direction: "up" | "down";
  disabled: boolean;
}) {
  return (
    <form action={moveService}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="direction" value={direction} />
      <Button variant="secondary" type="submit" disabled={disabled}>
        {direction === "up" ? "↑" : "↓"}
      </Button>
    </form>
  );
}

function DeleteButton({ id }: { id: string }) {
  return (
    <form action={deleteService}>
      <input type="hidden" name="id" value={id} />
      <Button variant="danger" type="submit">
        Delete
      </Button>
    </form>
  );
}
