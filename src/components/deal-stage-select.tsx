"use client";

import { useTransition } from "react";
import { Select } from "@/components/ui/select";
import { DEAL_STAGE_META, DEAL_STAGE_ORDER } from "@/lib/deal-stages";
import { updateDealStageAction } from "@/app/(app)/deals/actions";

export function DealStageSelect({ dealId, stage }: { dealId: string; stage: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <Select
      value={stage}
      disabled={isPending}
      onClick={(e) => e.stopPropagation()}
      onChange={(e) => {
        const newStage = e.target.value as (typeof DEAL_STAGE_ORDER)[number];
        startTransition(() => {
          updateDealStageAction(dealId, newStage);
        });
      }}
      className="h-7 py-0 text-xs"
    >
      {DEAL_STAGE_ORDER.map((s) => (
        <option key={s} value={s}>
          {DEAL_STAGE_META[s].label}
        </option>
      ))}
    </Select>
  );
}
