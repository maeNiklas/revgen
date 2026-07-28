import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DeleteButton } from "@/components/delete-button";
import { deleteCompanyAction } from "../actions";
import { formatCurrency, formatDate } from "@/lib/utils";
import { DEAL_STAGE_META } from "@/lib/deal-stages";
import { Pencil, Plus, Globe, Phone, MapPin } from "lucide-react";

export default async function CompanyDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;

  const company = await prisma.company.findUnique({
    where: { id },
    include: {
      owner: { select: { name: true } },
      contacts: { orderBy: { createdAt: "desc" } },
      deals: { orderBy: { createdAt: "desc" }, include: { contacts: { include: { contact: true } } } },
    },
  });

  if (!company) notFound();

  const deleteWithId = deleteCompanyAction.bind(null, company.id);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">{company.name}</h1>
          <p className="mt-1 text-sm text-slate-500">Ägare: {company.owner.name}</p>
        </div>
        <div className="flex gap-2">
          <Link href={`/companies/${company.id}/edit`}>
            <Button variant="outline" size="sm">
              <Pencil className="h-3.5 w-3.5" />
              Redigera
            </Button>
          </Link>
          <form action={deleteWithId}>
            <DeleteButton confirmMessage="Ta bort företaget? Detta går inte att ångra." />
          </form>
        </div>
      </div>

      {error === "has_deals" && (
        <div className="rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Företaget kan inte tas bort eftersom det har kopplade deals. Ta bort eller flytta dealsen först.
        </div>
      )}

      <div className="grid grid-cols-3 gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center gap-2 text-slate-600">
              <Globe className="h-4 w-4 text-slate-400" />
              {company.website || company.domain || "—"}
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Phone className="h-4 w-4 text-slate-400" />
              {company.phone || "—"}
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <MapPin className="h-4 w-4 text-slate-400" />
              {company.address || "—"}
            </div>
            {company.industry && (
              <div className="pt-1">
                <Badge>{company.industry}</Badge>
              </div>
            )}
            {company.notes && (
              <p className="whitespace-pre-wrap border-t border-slate-100 pt-3 text-slate-600">
                {company.notes}
              </p>
            )}
          </CardContent>
        </Card>

        <div className="col-span-2 space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Kontakter ({company.contacts.length})</CardTitle>
              <Link href={`/contacts/new?companyId=${company.id}`}>
                <Button size="sm" variant="outline">
                  <Plus className="h-3.5 w-3.5" />
                  Lägg till kontakt
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="p-0">
              {company.contacts.length === 0 ? (
                <p className="p-5 text-sm text-slate-500">Inga kontakter kopplade ännu.</p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {company.contacts.map((contact) => (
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

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Deals ({company.deals.length})</CardTitle>
              <Link href={`/deals/new?companyId=${company.id}`}>
                <Button size="sm" variant="outline">
                  <Plus className="h-3.5 w-3.5" />
                  Ny deal
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="p-0">
              {company.deals.length === 0 ? (
                <p className="p-5 text-sm text-slate-500">Inga deals kopplade ännu.</p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {company.deals.map((deal) => (
                    <li key={deal.id} className="flex items-center justify-between px-5 py-3">
                      <div>
                        <Link href={`/deals/${deal.id}`} className="font-medium text-slate-900 hover:underline">
                          {deal.title}
                        </Link>
                        <div className="mt-0.5 text-xs text-slate-500">
                          {deal.contacts.map((c) => `${c.contact.firstName} ${c.contact.lastName}`).join(", ") || "Ingen kontaktperson"}
                        </div>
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

      <p className="text-xs text-slate-400">Skapat {formatDate(company.createdAt)}</p>
    </div>
  );
}
