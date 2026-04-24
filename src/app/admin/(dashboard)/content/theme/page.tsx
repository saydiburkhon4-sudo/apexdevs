import { getSettings } from "@/lib/content";
import { Button, Card, Field, PageHeader } from "@/components/admin/ui";
import { saveTheme } from "../actions";
import { ColorField } from "./ColorField";

export const dynamic = "force-dynamic";

export default async function ThemePage() {
  const s = await getSettings();

  return (
    <div className="max-w-2xl">
      <PageHeader title="Theme" description="Accent color and page background." />
      <form action={saveTheme}>
        <Card className="space-y-5">
          <Field label="Accent color">
            <ColorField name="accentColor" defaultValue={s.accentColor} />
          </Field>
          <Field label="Background color">
            <ColorField name="backgroundColor" defaultValue={s.backgroundColor} />
          </Field>
          <div className="flex justify-end">
            <Button type="submit">Save theme</Button>
          </div>
        </Card>
      </form>
    </div>
  );
}
