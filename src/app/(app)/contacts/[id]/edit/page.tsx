import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/contact-form";
import { updateContactAction } from "../../actions";

export default async function EditContactPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [contact, companies] = await Promise.all([
    prisma.contact.findUnique({ where: { id } }),
    prisma.company.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
  ]);

  if (!contact) notFound();

  const updateWithId = updateContactAction.bind(null, contact.id);

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-semibold text-slate-900">
        Redigera {contact.firstName} {contact.lastName}
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>Kontaktuppgifter</CardTitle>
        </CardHeader>
        <CardContent>
          <ContactForm
            action={updateWithId}
            companies={companies}
            defaultValues={{
              firstName: contact.firstName,
              lastName: contact.lastName,
              email: contact.email ?? "",
              phone: contact.phone ?? "",
              title: contact.title ?? "",
              notes: contact.notes ?? "",
              companyId: contact.companyId ?? "",
            }}
            submitLabel="Spara ändringar"
          />
        </CardContent>
      </Card>
    </div>
  );
}
