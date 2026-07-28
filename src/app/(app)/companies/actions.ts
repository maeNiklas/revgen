"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { companySchema } from "@/lib/validation";

function parseCompanyForm(formData: FormData) {
  return companySchema.safeParse({
    name: formData.get("name"),
    domain: formData.get("domain"),
    industry: formData.get("industry"),
    phone: formData.get("phone"),
    website: formData.get("website"),
    address: formData.get("address"),
    notes: formData.get("notes"),
  });
}

export type CompanyActionState = { error?: string } | undefined;

export async function createCompanyAction(
  _prevState: CompanyActionState,
  formData: FormData
): Promise<CompanyActionState> {
  const user = await requireUser();
  const parsed = parseCompanyForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Ogiltiga uppgifter" };
  }

  const company = await prisma.company.create({
    data: { ...parsed.data, ownerId: user.id },
  });

  revalidatePath("/companies");
  redirect(`/companies/${company.id}`);
}

export async function updateCompanyAction(
  companyId: string,
  _prevState: CompanyActionState,
  formData: FormData
): Promise<CompanyActionState> {
  await requireUser();
  const parsed = parseCompanyForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Ogiltiga uppgifter" };
  }

  await prisma.company.update({
    where: { id: companyId },
    data: parsed.data,
  });

  revalidatePath("/companies");
  revalidatePath(`/companies/${companyId}`);
  redirect(`/companies/${companyId}`);
}

export async function deleteCompanyAction(companyId: string) {
  await requireUser();

  const dealCount = await prisma.deal.count({ where: { companyId } });
  if (dealCount > 0) {
    redirect(`/companies/${companyId}?error=has_deals`);
  }

  await prisma.company.delete({ where: { id: companyId } });
  revalidatePath("/companies");
  redirect("/companies");
}
