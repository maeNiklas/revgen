"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import type { ContactActionState } from "@/app/(app)/contacts/actions";

type ContactFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  title: string;
  notes: string;
  companyId: string;
};

export function ContactForm({
  action,
  companies,
  defaultValues,
  submitLabel = "Spara",
}: {
  action: (prevState: ContactActionState, formData: FormData) => Promise<ContactActionState>;
  companies: { id: string; name: string }[];
  defaultValues?: Partial<ContactFormValues>;
  submitLabel?: string;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="firstName">Förnamn *</Label>
          <Input id="firstName" name="firstName" required defaultValue={defaultValues?.firstName} />
        </div>
        <div>
          <Label htmlFor="lastName">Efternamn *</Label>
          <Input id="lastName" name="lastName" required defaultValue={defaultValues?.lastName} />
        </div>
      </div>
      <div>
        <Label htmlFor="companyId">Företag</Label>
        <Select id="companyId" name="companyId" defaultValue={defaultValues?.companyId ?? ""}>
          <option value="">Inget företag</option>
          {companies.map((company) => (
            <option key={company.id} value={company.id}>
              {company.name}
            </option>
          ))}
        </Select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="email">E-post</Label>
          <Input id="email" name="email" type="email" defaultValue={defaultValues?.email} />
        </div>
        <div>
          <Label htmlFor="phone">Telefon</Label>
          <Input id="phone" name="phone" defaultValue={defaultValues?.phone} />
        </div>
      </div>
      <div>
        <Label htmlFor="title">Titel/Roll</Label>
        <Input id="title" name="title" defaultValue={defaultValues?.title} />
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
