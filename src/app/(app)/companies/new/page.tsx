import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CompanyForm } from "@/components/company-form";
import { createCompanyAction } from "../actions";

export default function NewCompanyPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-semibold text-slate-900">Nytt företag</h1>
      <Card>
        <CardHeader>
          <CardTitle>Företagsuppgifter</CardTitle>
        </CardHeader>
        <CardContent>
          <CompanyForm action={createCompanyAction} submitLabel="Skapa företag" />
        </CardContent>
      </Card>
    </div>
  );
}
