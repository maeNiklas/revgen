import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DealStageSelect } from "@/components/deal-stage-select";
import { formatCurrency } from "@/lib/utils";
import { DEAL_STAGE_META, DEAL_STAGE_ORDER } from "@/lib/deal-stages";
import { Plus } from "lucide-react";

export default async function DealsPage() {
  const deals = await prisma.deal.findMany({
    orderBy: { createdAt: "desc" },
    include: { company: { select: { id: true, name: true } } },
  });

  const dealsByStage = DEAL_STAGE_ORDER.map((stage) => ({
    stage,
    deals: deals.filter((deal) => deal.stage === stage),
  }));

  const totalValue = deals
    .filter((d) => d.stage !== "LOST")
    .reduce((sum, d) => sum + Number(d.value), 0);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Deals</h1>
          <p className="mt-1 text-sm text-slate-500">
            {deals.length} deals · {formatCurrency(totalValue)} totalt pipelinevärde
          </p>
        </div>
        <Link href="/deals/new">
          <Button>
            <Plus className="h-4 w-4" />
            Ny deal
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-6 gap-4">
        {dealsByStage.map(({ stage, deals: stageDeals }) => {
          const stageValue = stageDeals.reduce((sum, d) => sum + Number(d.value), 0);
          return (
            <div key={stage} className="min-w-0">
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {DEAL_STAGE_META[stage].label}
                </span>
                <span className="text-xs text-slate-400">{stageDeals.length}</span>
              </div>
              <div className="mb-2 px-1 text-xs text-slate-400">{formatCurrency(stageValue)}</div>
              <div className="space-y-2">
                {stageDeals.map((deal) => (
                  <Link key={deal.id} href={`/deals/${deal.id}`} className="block">
                    <Card className="p-3 hover:border-slate-300">
                      <div className="truncate text-sm font-medium text-slate-900">{deal.title}</div>
                      <div className="mt-0.5 truncate text-xs text-slate-500">{deal.company.name}</div>
                      <div className="mt-2 text-sm font-semibold text-slate-700">
                        {formatCurrency(deal.value, deal.currency)}
                      </div>
                      <div className="mt-2">
                        <DealStageSelect dealId={deal.id} stage={deal.stage} />
                      </div>
                    </Card>
                  </Link>
                ))}
                {stageDeals.length === 0 && (
                  <div className="rounded-md border border-dashed border-slate-200 p-3 text-center text-xs text-slate-300">
                    Inga deals
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
