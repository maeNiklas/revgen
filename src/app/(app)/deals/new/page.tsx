import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DealForm } from "@/components/deal-form";
import { createDealAction } from "../actions";

export default async function NewDealPage({
  searchParams,
}: {
  searchParams: Promise<{ companyId?: string }>;
}) {
  const { companyId } = await searchParams;
  const [companies, contacts] = await Promise.all([
    prisma.company.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
    prisma.contact.findMany({
      orderBy: { firstName: "asc" },
      select: { id: true, firstName: true, lastName: true, companyId: true },
    }),
  ]);

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-semibold text-slate-900">Ny deal</h1>
      <Card>
        <CardHeader>
          <CardTitle>Dealuppgifter</CardTitle>
        </CardHeader>
        <CardContent>
          <DealForm
            action={createDealAction}
            companies={companies}
            contacts={contacts}
            defaultValues={{ companyId: companyId ?? "" }}
            submitLabel="Skapa deal"
          />
        </CardContent>
      </Card>
    </div>
  );
}
