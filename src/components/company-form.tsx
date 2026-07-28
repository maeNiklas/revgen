"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { CompanyActionState } from "@/app/(app)/companies/actions";

type CompanyFormValues = {
  name: string;
  domain: string;
  industry: string;
  phone: string;
  website: string;
  address: string;
  notes: string;
};

export function CompanyForm({
  action,
  defaultValues,
  submitLabel = "Spara",
}: {
  action: (prevState: CompanyActionState, formData: FormData) => Promise<CompanyActionState>;
  defaultValues?: Partial<CompanyFormValues>;
  submitLabel?: string;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <Label htmlFor="name">Företagsnamn *</Label>
        <Input id="name" name="name" required defaultValue={defaultValues?.name} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="domain">Domän</Label>
          <Input id="domain" name="domain" placeholder="exempel.se" defaultValue={defaultValues?.domain} />
        </div>
        <div>
          <Label htmlFor="industry">Bransch</Label>
          <Input id="industry" name="industry" defaultValue={defaultValues?.industry} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="phone">Telefon</Label>
          <Input id="phone" name="phone" defaultValue={defaultValues?.phone} />
        </div>
        <div>
          <Label htmlFor="website">Webbplats</Label>
          <Input id="website" name="website" placeholder="https://" defaultValue={defaultValues?.website} />
        </div>
      </div>
      <div>
        <Label htmlFor="address">Adress</Label>
        <Input id="address" name="address" defaultValue={defaultValues?.address} />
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
