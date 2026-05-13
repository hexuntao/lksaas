import type { ReactNode } from "react";

interface ProtectedShellProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
}

export function ProtectedShell({
  title,
  description,
  actions,
  children,
}: ProtectedShellProps) {
  return (
    <main className="bg-background text-foreground min-h-screen">
      <div className="mx-auto w-full max-w-7xl px-6 py-10">
        <header className="mb-8 flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-normal">{title}</h1>
            {description ? (
              <p className="text-muted-foreground max-w-2xl text-sm leading-6">
                {description}
              </p>
            ) : null}
          </div>
          {actions ? (
            <div className="flex items-center gap-2">{actions}</div>
          ) : null}
        </header>
        {children}
      </div>
    </main>
  );
}
