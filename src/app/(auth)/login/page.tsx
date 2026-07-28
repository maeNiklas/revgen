"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction } from "../actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(loginAction, undefined);

  return (
    <Card>
      <CardContent className="p-6">
        <h1 className="mb-5 text-lg font-semibold text-slate-900">Logga in</h1>
        <form action={formAction} className="space-y-4">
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
              autoComplete="current-password"
            />
          </div>
          {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
          <Button type="submit" className="w-full" disabled={pending}>
            {pending ? "Loggar in…" : "Logga in"}
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-500">
          Inget konto?{" "}
          <Link href="/register" className="font-medium text-slate-900 underline">
            Registrera dig
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
