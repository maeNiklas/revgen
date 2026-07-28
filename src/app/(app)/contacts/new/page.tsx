import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/contact-form";
import { createContactAction } from "../actions";

export default async function NewContactPage({
  searchParams,
}: {
  searchParams: Promise<{ companyId?: string }>;
}) {
  const { companyId } = await searchParams;
  const companies = await prisma.company.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-semibold text-slate-900">Ny kontakt</h1>
      <Card>
        <CardHeader>
          <CardTitle>Kontaktuppgifter</CardTitle>
        </CardHeader>
        <CardContent>
          <ContactForm
            action={createContactAction}
            companies={companies}
            defaultValues={{ companyId: companyId ?? "" }}
            submitLabel="Skapa kontakt"
          />
        </CardContent>
      </Card>
    </div>
  );
}
