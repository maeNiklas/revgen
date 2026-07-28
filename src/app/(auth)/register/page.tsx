"use client";

import Link from "next/link";
import { useActionState } from "react";
import { registerAction } from "../actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

export default function RegisterPage() {
  const [state, formAction, pending] = useActionState(registerAction, undefined);

  return (
    <Card>
      <CardContent className="p-6">
        <h1 className="mb-5 text-lg font-semibold text-slate-900">Skapa konto</h1>
        <form action={formAction} className="space-y-4">
          <div>
            <Label htmlFor="name">Namn</Label>
            <Input id="name" name="name" type="text" required autoComplete="name" />
          </div>
          <div>
            <Label htmlFor="email">E-post</Label>
            <Input id="email" name="email" type="email" required autoComplete="email" />
          </div>
          <div>
            <Label htmlFor="password">Lösenord</Label>
            <Input
              id="password"
              name="password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
            />
          </div>
          {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
          <Button type="submit" className="w-full" disabled={pending}>
            {pending ? "Skapar konto…" : "Skapa konto"}
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-500">
          Har du redan ett konto?{" "}
          <Link href="/login" className="font-medium text-slate-900 underline">
            Logga in
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
