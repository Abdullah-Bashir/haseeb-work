"use client";

import { ModeToggle } from "@/components/mode-toggle";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-bold tracking-tight">
        🚀 Next.js Starter Template
      </h1>
      <p className="text-muted-foreground text-center max-w-md">
        This project comes preconfigured with <strong>Next.js</strong>,{" "}
        <strong>shadcn/ui</strong>, <strong>Tailwind CSS</strong>,{" "}
        <strong>TypeScript</strong>, and a <strong>Theme Toggle</strong>.
      </p>

      <div className="flex gap-4">
        <ModeToggle />
      </div>
    </main>
  );
}
