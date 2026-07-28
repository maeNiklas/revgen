import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DealForm } from "@/components/deal-form";
import { updateDealAction } from "../../actions";

export default async function EditDealPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [deal, companies, contacts] = await Promise.all([
    prisma.deal.findUnique({ where: { id }, include: { contacts: true } }),
    prisma.company.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
    prisma.contact.findMany({
      orderBy: { firstName: "asc" },
      select: { id: true, firstName: true, lastName: true, companyId: true },
    }),
  ]);

  if (!deal) notFound();

  const updateWithId = updateDealAction.bind(null, deal.id);

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-semibold text-slate-900">Redigera {deal.title}</h1>
      <Card>
        <CardHeader>
          <CardTitle>Dealuppgifter</CardTitle>
        </CardHeader>
        <CardContent>
          <DealForm
            action={updateWithId}
            companies={companies}
            contacts={contacts}
            defaultValues={{
              title: deal.title,
              value: deal.value.toString(),
              currency: deal.currency,
              stage: deal.stage,
              closeDate: deal.closeDate ? deal.closeDate.toISOString().slice(0, 10) : "",
              notes: deal.notes ?? "",
              companyId: deal.companyId,
              contactIds: deal.contacts.map((c) => c.contactId),
            }}
            submitLabel="Spara ändringar"
          />
        </CardContent>
      </Card>
    </div>
  );
}
