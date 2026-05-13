export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="mx-auto w-full max-w-5xl px-6 py-12">{children}</div>
    </div>
  );
}
