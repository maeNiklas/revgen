export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="text-2xl font-bold text-slate-900">Revgen CRM</div>
          <p className="mt-1 text-sm text-slate-500">Företag, kontakter och deals på ett ställe</p>
        </div>
        {children}
      </div>
    </div>
  );
}
