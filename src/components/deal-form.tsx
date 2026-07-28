"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { DEAL_STAGE_META, DEAL_STAGE_ORDER } from "@/lib/deal-stages";
import type { DealActionState } from "@/app/(app)/deals/actions";

type DealFormValues = {
  title: string;
  value: string;
  currency: string;
  stage: string;
  closeDate: string;
  notes: string;
  companyId: string;
  contactIds: string[];
};

export function DealForm({
  action,
  companies,
  contacts,
  defaultValues,
  submitLabel = "Spara",
}: {
  action: (prevState: DealActionState, formData: FormData) => Promise<DealActionState>;
  companies: { id: string; name: string }[];
  contacts: { id: string; firstName: string; lastName: string; companyId: string | null }[];
  defaultValues?: Partial<DealFormValues>;
  submitLabel?: string;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const [companyId, setCompanyId] = useState(defaultValues?.companyId ?? "");
  const selectedContactIds = new Set(defaultValues?.contactIds ?? []);

  const relevantContacts = contacts.filter((c) => c.companyId === companyId);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <Label htmlFor="title">Titel *</Label>
        <Input id="title" name="title" required defaultValue={defaultValues?.title} />
      </div>

      <div>
        <Label htmlFor="companyId">Företag *</Label>
        <Select
          id="companyId"
          name="companyId"
          required
          value={companyId}
          onChange={(e) => setCompanyId(e.target.value)}
        >
          <option value="">Välj företag</option>
          {companies.map((company) => (
            <option key={company.id} value={company.id}>
              {company.name}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <Label>Kontaktpersoner</Label>
        {companyId === "" ? (
          <p className="text-sm text-slate-400">Välj ett företag för att se dess kontakter.</p>
        ) : relevantContacts.length === 0 ? (
          <p className="text-sm text-slate-400">Företaget har inga kontakter ännu.</p>
        ) : (
          <div className="space-y-1.5 rounded-md border border-slate-200 p-3">
            {relevantContacts.map((contact) => (
              <label key={contact.id} className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  name="contactIds"
                  value={contact.id}
                  defaultChecked={selectedContactIds.has(contact.id)}
                  className="h-4 w-4 rounded border-slate-300"
                />
                {contact.firstName} {contact.lastName}
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <Label htmlFor="value">Värde</Label>
          <Input id="value" name="value" type="number" step="1" min="0" defaultValue={defaultValues?.value ?? "0"} />
        </div>
        <div>
          <Label htmlFor="currency">Valuta</Label>
          <Input id="currency" name="currency" defaultValue={defaultValues?.currency ?? "SEK"} />
        </div>
        <div>
          <Label htmlFor="closeDate">Beräknat stängningsdatum</Label>
          <Input id="closeDate" name="closeDate" type="date" defaultValue={defaultValues?.closeDate} />
        </div>
      </div>

      <div>
        <Label htmlFor="stage">Stadie</Label>
        <Select id="stage" name="stage" defaultValue={defaultValues?.stage ?? "LEAD"}>
          {DEAL_STAGE_ORDER.map((stage) => (
            <option key={stage} value={stage}>
              {DEAL_STAGE_META[stage].label}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <Label htmlFor="notes">Anteckningar</Label>
        <Textarea id="notes" name="notes" rows={4} defaultValue={defaultValues?.notes} />
      </div>

      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
      <div className="flex justify-end gap-2 pt-2">
        <Button type="submit" disabled={pending}>
          {pending ? "Sparar…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
