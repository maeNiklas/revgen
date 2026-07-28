import { requireUser } from "@/lib/auth";
import { logoutAction } from "@/app/(auth)/actions";
import { SidebarNav } from "@/components/sidebar-nav";
import { initials } from "@/lib/utils";
import { LogOut } from "lucide-react";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();

  return (
    <div className="flex min-h-screen">
      <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-4 py-5">
        <div className="mb-6 px-2 text-lg font-bold text-slate-900">Revgen CRM</div>
        <SidebarNav />
        <div className="mt-auto flex items-center gap-3 border-t border-slate-100 pt-4">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
            {initials(user.name)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium text-slate-900">{user.name}</div>
            <div className="truncate text-xs text-slate-500">{user.email}</div>
          </div>
          <form action={logoutAction}>
            <button
              type="submit"
              title="Logga ut"
              className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </form>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto p-8">{children}</main>
    </div>
  );
}
