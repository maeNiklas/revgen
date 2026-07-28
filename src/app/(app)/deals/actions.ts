"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { dealSchema, type DEAL_STAGES } from "@/lib/validation";

function parseDealForm(formData: FormData) {
  return dealSchema.safeParse({
    title: formData.get("title"),
    value: formData.get("value"),
    currency: formData.get("currency") || "SEK",
    stage: formData.get("stage"),
    closeDate: formData.get("closeDate"),
    notes: formData.get("notes"),
    companyId: formData.get("companyId"),
    contactIds: formData.getAll("contactIds"),
  });
}

export type DealActionState = { error?: string } | undefined;

export async function createDealAction(
  _prevState: DealActionState,
  formData: FormData
): Promise<DealActionState> {
  const user = await requireUser();
  const parsed = parseDealForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Ogiltiga uppgifter" };
  }

  const { contactIds, closeDate, ...rest } = parsed.data;

  const deal = await prisma.deal.create({
    data: {
      ...rest,
      closeDate: closeDate ? new Date(closeDate) : null,
      ownerId: user.id,
      contacts: { create: contactIds.map((contactId) => ({ contactId })) },
    },
  });

  revalidatePath("/deals");
  revalidatePath(`/companies/${rest.companyId}`);
  redirect(`/deals/${deal.id}`);
}

export async function updateDealAction(
  dealId: string,
  _prevState: DealActionState,
  formData: FormData
): Promise<DealActionState> {
  await requireUser();
  const parsed = parseDealForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Ogiltiga uppgifter" };
  }

  const { contactIds, closeDate, ...rest } = parsed.data;

  await prisma.$transaction([
    prisma.dealContact.deleteMany({ where: { dealId } }),
    prisma.deal.update({
      where: { id: dealId },
      data: {
        ...rest,
        closeDate: closeDate ? new Date(closeDate) : null,
        contacts: { create: contactIds.map((contactId) => ({ contactId })) },
      },
    }),
  ]);

  revalidatePath("/deals");
  revalidatePath(`/deals/${dealId}`);
  revalidatePath(`/companies/${rest.companyId}`);
  redirect(`/deals/${dealId}`);
}

export async function updateDealStageAction(dealId: string, stage: (typeof DEAL_STAGES)[number]) {
  await requireUser();
  await prisma.deal.update({ where: { id: dealId }, data: { stage } });
  revalidatePath("/deals");
}

export async function deleteDealAction(dealId: string) {
  await requireUser();
  const deal = await prisma.deal.delete({ where: { id: dealId } });
  revalidatePath("/deals");
  revalidatePath(`/companies/${deal.companyId}`);
  redirect("/deals");
}
