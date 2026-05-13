import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface DocsComponentProps {
  children: ReactNode;
  className?: string;
}

export function Callout({ children, className }: DocsComponentProps) {
  return (
    <aside
      className={cn(
        "border-border bg-muted text-muted-foreground my-6 rounded-lg border px-4 py-3 text-sm",
        className,
      )}
    >
      {children}
    </aside>
  );
}

export function Tabs({ children, className }: DocsComponentProps) {
  return <div className={cn("my-6 space-y-3", className)}>{children}</div>;
}

export function Steps({ children, className }: DocsComponentProps) {
  return (
    <div className={cn("border-border my-6 border-l pl-5", className)}>
      {children}
    </div>
  );
}

export function FileTree({ children, className }: DocsComponentProps) {
  return (
    <pre
      className={cn(
        "border-border bg-card my-6 overflow-x-auto rounded-lg border p-4 font-mono text-sm",
        className,
      )}
    >
      {children}
    </pre>
  );
}

export function Cards({ children, className }: DocsComponentProps) {
  return (
    <div className={cn("my-6 grid gap-4 sm:grid-cols-2", className)}>
      {children}
    </div>
  );
}

export function CodeBlock({ children, className }: DocsComponentProps) {
  return (
    <pre
      className={cn(
        "bg-secondary my-6 overflow-x-auto rounded-lg p-4 font-mono text-sm",
        className,
      )}
    >
      {children}
    </pre>
  );
}

export function DynamicCodeBlock({ children, className }: DocsComponentProps) {
  return <CodeBlock className={className}>{children}</CodeBlock>;
}

export function LinkedCard({
  children,
  className,
  href,
}: DocsComponentProps & { href: string }) {
  return (
    <a
      className={cn(
        "border-border bg-card text-card-foreground hover:bg-accent block rounded-lg border p-4 transition-colors",
        className,
      )}
      href={href}
    >
      {children}
    </a>
  );
}

export function PackageInstall({ children, className }: DocsComponentProps) {
  return <CodeBlock className={className}>{children}</CodeBlock>;
}

export const docsComponents = {
  Callout,
  Tabs,
  Steps,
  FileTree,
  Cards,
  CodeBlock,
  DynamicCodeBlock,
  LinkedCard,
  PackageInstall,
  h1: ({ className, ...props }: ComponentPropsWithoutRef<"h1">) => (
    <h1
      className={cn("mb-4 text-4xl font-semibold tracking-normal", className)}
      {...props}
    />
  ),
  h2: ({ className, ...props }: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className={cn(
        "mt-10 mb-4 text-2xl font-semibold tracking-normal",
        className,
      )}
      {...props}
    />
  ),
  h3: ({ className, ...props }: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className={cn(
        "mt-8 mb-3 text-xl font-semibold tracking-normal",
        className,
      )}
      {...props}
    />
  ),
  p: ({ className, ...props }: ComponentPropsWithoutRef<"p">) => (
    <p
      className={cn("text-muted-foreground my-4 leading-7", className)}
      {...props}
    />
  ),
  ul: ({ className, ...props }: ComponentPropsWithoutRef<"ul">) => (
    <ul className={cn("my-4 list-disc space-y-2 pl-6", className)} {...props} />
  ),
  a: ({ className, ...props }: ComponentPropsWithoutRef<"a">) => (
    <a
      className={cn("text-primary font-medium underline", className)}
      {...props}
    />
  ),
  code: ({ className, ...props }: ComponentPropsWithoutRef<"code">) => (
    <code
      className={cn(
        "bg-secondary rounded px-1.5 py-0.5 font-mono text-sm",
        className,
      )}
      {...props}
    />
  ),
};
