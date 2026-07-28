import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DeleteButton } from "@/components/delete-button";
import { deleteContactAction } from "../actions";
import { formatCurrency, formatDate } from "@/lib/utils";
import { DEAL_STAGE_META } from "@/lib/deal-stages";
import { Pencil, Mail, Phone, Building2 } from "lucide-react";

export default async function ContactDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const contact = await prisma.contact.findUnique({
    where: { id },
    include: {
      company: true,
      deals: { include: { deal: { include: { company: true } } } },
    },
  });

  if (!contact) notFound();

  const deleteWithId = deleteContactAction.bind(null, contact.id);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            {contact.firstName} {contact.lastName}
          </h1>
          {contact.title && <p className="mt-1 text-sm text-slate-500">{contact.title}</p>}
        </div>
        <div className="flex gap-2">
          <Link href={`/contacts/${contact.id}/edit`}>
            <Button variant="outline" size="sm">
              <Pencil className="h-3.5 w-3.5" />
              Redigera
            </Button>
          </Link>
          <form action={deleteWithId}>
            <DeleteButton confirmMessage="Ta bort kontakten? Detta går inte att ångra." />
          </form>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center gap-2 text-slate-600">
              <Building2 className="h-4 w-4 text-slate-400" />
              {contact.company ? (
                <Link href={`/companies/${contact.company.id}`} className="hover:underline">
                  {contact.company.name}
                </Link>
              ) : (
                "Inget företag"
              )}
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Mail className="h-4 w-4 text-slate-400" />
              {contact.email || "—"}
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Phone className="h-4 w-4 text-slate-400" />
              {contact.phone || "—"}
            </div>
            {contact.notes && (
              <p className="whitespace-pre-wrap border-t border-slate-100 pt-3 text-slate-600">
                {contact.notes}
              </p>
            )}
          </CardContent>
        </Card>

        <div className="col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Deals ({contact.deals.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {contact.deals.length === 0 ? (
                <p className="p-5 text-sm text-slate-500">Inga deals kopplade ännu.</p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {contact.deals.map(({ deal }) => (
                    <li key={deal.id} className="flex items-center justify-between px-5 py-3">
                      <div>
                        <Link href={`/deals/${deal.id}`} className="font-medium text-slate-900 hover:underline">
                          {deal.title}
                        </Link>
                        <div className="mt-0.5 text-xs text-slate-500">{deal.company.name}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-slate-700">{formatCurrency(deal.value, deal.currency)}</span>
                        <Badge variant={DEAL_STAGE_META[deal.stage].badge}>{DEAL_STAGE_META[deal.stage].label}</Badge>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <p className="text-xs text-slate-400">Skapad {formatDate(contact.createdAt)}</p>
    </div>
  );
}
