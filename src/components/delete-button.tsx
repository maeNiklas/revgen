"use client";

import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

export function DeleteButton({ confirmMessage = "Är du säker på att du vill ta bort detta?" }: { confirmMessage?: string }) {
  return (
    <Button
      type="submit"
      variant="destructive"
      size="sm"
      onClick={(e) => {
        if (!confirm(confirmMessage)) e.preventDefault();
      }}
    >
      <Trash2 className="h-3.5 w-3.5" />
      Ta bort
    </Button>
  );
}
