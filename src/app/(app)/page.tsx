import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";
import { DEAL_STAGE_META, DEAL_STAGE_ORDER } from "@/lib/deal-stages";
import { Building2, Users, HandCoins, TrendingUp } from "lucide-react";

export default async function DashboardPage() {
  const [companyCount, contactCount, deals] = await Promise.all([
    prisma.company.count(),
    prisma.contact.count(),
    prisma.deal.findMany({
      include: { company: { select: { id: true, name: true } } },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const openDeals = deals.filter((d) => d.stage !== "WON" && d.stage !== "LOST");
  const wonDeals = deals.filter((d) => d.stage === "WON");
  const pipelineValue = openDeals.reduce((sum, d) => sum + Number(d.value), 0);
  const wonValue = wonDeals.reduce((sum, d) => sum + Number(d.value), 0);

  const stats = [
    { label: "Företag", value: companyCount, icon: Building2, href: "/companies" },
    { label: "Kontakter", value: contactCount, icon: Users, href: "/contacts" },
    { label: "Öppna deals", value: openDeals.length, icon: HandCoins, href: "/deals" },
    { label: "Vunnet värde", value: formatCurrency(wonValue), icon: TrendingUp, href: "/deals" },
  ];

  const stageCounts = DEAL_STAGE_ORDER.map((stage) => ({
    stage,
    count: deals.filter((d) => d.stage === stage).length,
    value: deals.filter((d) => d.stage === stage).reduce((sum, d) => sum + Number(d.value), 0),
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Översikt</h1>
        <p className="mt-1 text-sm text-slate-500">
          {formatCurrency(pipelineValue)} i öppen pipeline över {openDeals.length} deals
        </p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, href }) => (
          <Link key={label} href={href}>
            <Card className="p-5 hover:border-slate-300">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">{label}</span>
                <Icon className="h-4 w-4 text-slate-400" />
              </div>
              <div className="mt-2 text-2xl font-semibold text-slate-900">{value}</div>
            </Card>
          </Link>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pipeline per stadie</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {stageCounts.map(({ stage, count, value }) => (
            <div key={stage} className="flex items-center justify-between text-sm">
              <Badge variant={DEAL_STAGE_META[stage].badge}>{DEAL_STAGE_META[stage].label}</Badge>
              <span className="text-slate-500">{count} deals</span>
              <span className="font-medium text-slate-700">{formatCurrency(value)}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Senaste deals</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {deals.length === 0 ? (
            <p className="p-5 text-sm text-slate-500">Inga deals ännu.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {deals.slice(0, 5).map((deal) => (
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
  );
}
