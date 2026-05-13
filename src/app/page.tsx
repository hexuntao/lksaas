export default function HomePage() {
  return (
    <main className="bg-background text-foreground min-h-screen">
      <section className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center px-6 py-16">
        <div className="max-w-2xl space-y-6">
          <p className="text-muted-foreground text-sm font-medium">LKSaaS</p>
          <h1 className="text-4xl font-semibold tracking-normal sm:text-6xl">
            Production SaaS foundation
          </h1>
          <p className="text-muted-foreground max-w-xl text-base leading-7 sm:text-lg">
            This codebase is being built as a strict MkSaaS-style architecture
            replica with provider boundaries, content systems, authentication,
            billing, credits, jobs, and deployment readiness.
          </p>
        </div>
      </section>
    </main>
  );
}
