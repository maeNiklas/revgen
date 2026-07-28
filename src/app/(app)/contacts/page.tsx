import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Users } from "lucide-react";

export default async function ContactsPage() {
  const contacts = await prisma.contact.findMany({
    orderBy: { createdAt: "desc" },
    include: { company: { select: { id: true, name: true } }, _count: { select: { deals: true } } },
  });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Kontakter</h1>
          <p className="mt-1 text-sm text-slate-500">{contacts.length} kontakter</p>
        </div>
        <Link href="/contacts/new">
          <Button>
            <Plus className="h-4 w-4" />
            Ny kontakt
          </Button>
        </Link>
      </div>

      {contacts.length === 0 ? (
        <Card className="flex flex-col items-center gap-3 p-12 text-center">
          <Users className="h-8 w-8 text-slate-300" />
          <p className="text-sm text-slate-500">Inga kontakter ännu. Lägg till din första kontakt.</p>
          <Link href="/contacts/new">
            <Button size="sm">
              <Plus className="h-4 w-4" />
              Ny kontakt
            </Button>
          </Link>
        </Card>
      ) : (
        <Card className="overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs font-medium uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Namn</th>
                <th className="px-5 py-3">Företag</th>
                <th className="px-5 py-3">E-post</th>
                <th className="px-5 py-3">Telefon</th>
                <th className="px-5 py-3 text-right">Deals</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {contacts.map((contact) => (
                <tr key={contact.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3">
                    <Link href={`/contacts/${contact.id}`} className="font-medium text-slate-900 hover:underline">
                      {contact.firstName} {contact.lastName}
                    </Link>
                    {contact.title && <div className="text-xs text-slate-500">{contact.title}</div>}
                  </td>
                  <td className="px-5 py-3 text-slate-500">
                    {contact.company ? (
                      <Link href={`/companies/${contact.company.id}`} className="hover:underline">
                        {contact.company.name}
                      </Link>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="px-5 py-3 text-slate-500">{contact.email || "—"}</td>
                  <td className="px-5 py-3 text-slate-500">{contact.phone || "—"}</td>
                  <td className="px-5 py-3 text-right text-slate-700">{contact._count.deals}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
