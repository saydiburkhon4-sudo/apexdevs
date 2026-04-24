"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

async function requireAuth() {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");
}

export async function toggleRead(fd: FormData) {
  await requireAuth();
  const id = String(fd.get("id") ?? "");
  const target = fd.get("read") === "true";
  if (!id) return;
  await prisma.contactSubmission.update({
    where: { id },
    data: { read: target },
  });
  revalidatePath("/admin/submissions");
  revalidatePath("/admin");
}

export async function archiveSubmission(fd: FormData) {
  await requireAuth();
  const id = String(fd.get("id") ?? "");
  if (!id) return;
  await prisma.contactSubmission.update({
    where: { id },
    data: { archived: true, read: true },
  });
  revalidatePath("/admin/submissions");
  revalidatePath("/admin");
}

export async function deleteSubmission(fd: FormData) {
  await requireAuth();
  const id = String(fd.get("id") ?? "");
  if (!id) return;
  await prisma.contactSubmission.delete({ where: { id } });
  revalidatePath("/admin/submissions");
  revalidatePath("/admin");
}
