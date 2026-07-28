"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { contactSchema } from "@/lib/validation";

function parseContactForm(formData: FormData) {
  return contactSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    title: formData.get("title"),
    notes: formData.get("notes"),
    companyId: formData.get("companyId"),
  });
}

export type ContactActionState = { error?: string } | undefined;

export async function createContactAction(
  _prevState: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  const user = await requireUser();
  const parsed = parseContactForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Ogiltiga uppgifter" };
  }

  const { companyId, email, ...rest } = parsed.data;

  const contact = await prisma.contact.create({
    data: {
      ...rest,
      email: email || null,
      companyId: companyId || null,
      ownerId: user.id,
    },
  });

  revalidatePath("/contacts");
  if (companyId) revalidatePath(`/companies/${companyId}`);
  redirect(`/contacts/${contact.id}`);
}

export async function updateContactAction(
  contactId: string,
  _prevState: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  await requireUser();
  const parsed = parseContactForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Ogiltiga uppgifter" };
  }

  const { companyId, email, ...rest } = parsed.data;

  await prisma.contact.update({
    where: { id: contactId },
    data: {
      ...rest,
      email: email || null,
      companyId: companyId || null,
    },
  });

  revalidatePath("/contacts");
  revalidatePath(`/contacts/${contactId}`);
  if (companyId) revalidatePath(`/companies/${companyId}`);
  redirect(`/contacts/${contactId}`);
}

export async function deleteContactAction(contactId: string) {
  await requireUser();
  await prisma.contact.delete({ where: { id: contactId } });
  revalidatePath("/contacts");
  redirect("/contacts");
}
