import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DeleteButton } from "@/components/delete-button";
import { deleteDealAction } from "../actions";
import { formatCurrency, formatDate } from "@/lib/utils";
import { DEAL_STAGE_META } from "@/lib/deal-stages";
import { Pencil, Building2, Calendar } from "lucide-react";

export default async function DealDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const deal = await prisma.deal.findUnique({
    where: { id },
    include: {
      company: true,
      owner: { select: { name: true } },
      contacts: { include: { contact: true } },
    },
  });

  if (!deal) notFound();

  const deleteWithId = deleteDealAction.bind(null, deal.id);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold text-slate-900">{deal.title}</h1>
            <Badge variant={DEAL_STAGE_META[deal.stage].badge}>{DEAL_STAGE_META[deal.stage].label}</Badge>
          </div>
          <p className="mt-1 text-sm text-slate-500">Ägare: {deal.owner.name}</p>
        </div>
        <div className="flex gap-2">
          <Link href={`/deals/${deal.id}/edit`}>
            <Button variant="outline" size="sm">
              <Pencil className="h-3.5 w-3.5" />
              Redigera
            </Button>
          </Link>
          <form action={deleteWithId}>
            <DeleteButton confirmMessage="Ta bort dealen? Detta går inte att ångra." />
          </form>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="text-2xl font-semibold text-slate-900">
              {formatCurrency(deal.value, deal.currency)}
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Building2 className="h-4 w-4 text-slate-400" />
              <Link href={`/companies/${deal.company.id}`} className="hover:underline">
                {deal.company.name}
              </Link>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Calendar className="h-4 w-4 text-slate-400" />
              {formatDate(deal.closeDate)}
            </div>
            {deal.notes && (
              <p className="whitespace-pre-wrap border-t border-slate-100 pt-3 text-slate-600">
                {deal.notes}
              </p>
            )}
          </CardContent>
        </Card>

        <div className="col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Kontaktpersoner ({deal.contacts.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {deal.contacts.length === 0 ? (
                <p className="p-5 text-sm text-slate-500">Inga kontaktpersoner kopplade.</p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {deal.contacts.map(({ contact }) => (
                    <li key={contact.id} className="flex items-center justify-between px-5 py-3">
                      <Link href={`/contacts/${contact.id}`} className="font-medium text-slate-900 hover:underline">
                        {contact.firstName} {contact.lastName}
                      </Link>
                      <span className="text-sm text-slate-500">{contact.title || contact.email || ""}</span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <p className="text-xs text-slate-400">Skapad {formatDate(deal.createdAt)}</p>
    </div>
  );
}
