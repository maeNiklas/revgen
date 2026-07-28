import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Building2 } from "lucide-react";

export default async function CompaniesPage() {
  const companies = await prisma.company.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { contacts: true, deals: true } } },
  });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Företag</h1>
          <p className="mt-1 text-sm text-slate-500">{companies.length} företag</p>
        </div>
        <Link href="/companies/new">
          <Button>
            <Plus className="h-4 w-4" />
            Nytt företag
          </Button>
        </Link>
      </div>

      {companies.length === 0 ? (
        <Card className="flex flex-col items-center gap-3 p-12 text-center">
          <Building2 className="h-8 w-8 text-slate-300" />
          <p className="text-sm text-slate-500">Inga företag ännu. Skapa ditt första företag.</p>
          <Link href="/companies/new">
            <Button size="sm">
              <Plus className="h-4 w-4" />
              Nytt företag
            </Button>
          </Link>
        </Card>
      ) : (
        <Card className="overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs font-medium uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Namn</th>
                <th className="px-5 py-3">Bransch</th>
                <th className="px-5 py-3">Domän</th>
                <th className="px-5 py-3 text-right">Kontakter</th>
                <th className="px-5 py-3 text-right">Deals</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {companies.map((company) => (
                <tr key={company.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3">
                    <Link href={`/companies/${company.id}`} className="font-medium text-slate-900 hover:underline">
                      {company.name}
                    </Link>
                  </td>
                  <td className="px-5 py-3 text-slate-500">{company.industry || "—"}</td>
                  <td className="px-5 py-3 text-slate-500">{company.domain || "—"}</td>
                  <td className="px-5 py-3 text-right text-slate-700">{company._count.contacts}</td>
                  <td className="px-5 py-3 text-right text-slate-700">{company._count.deals}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
