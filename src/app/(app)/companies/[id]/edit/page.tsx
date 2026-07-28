import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CompanyForm } from "@/components/company-form";
import { updateCompanyAction } from "../../actions";

export default async function EditCompanyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const company = await prisma.company.findUnique({ where: { id } });
  if (!company) notFound();

  const updateWithId = updateCompanyAction.bind(null, company.id);

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-semibold text-slate-900">Redigera {company.name}</h1>
      <Card>
        <CardHeader>
          <CardTitle>Företagsuppgifter</CardTitle>
        </CardHeader>
        <CardContent>
          <CompanyForm
            action={updateWithId}
            defaultValues={{
              name: company.name,
              domain: company.domain ?? "",
              industry: company.industry ?? "",
              phone: company.phone ?? "",
              website: company.website ?? "",
              address: company.address ?? "",
              notes: company.notes ?? "",
            }}
            submitLabel="Spara ändringar"
          />
        </CardContent>
      </Card>
    </div>
  );
}
