
'use client';

import { ArrowRight } from 'lucide-react';

const ArchBox = ({ title, description, items, className }: { title: string, description: string, items?: string[], className?: string }) => (
  <div className={className}>
    <div className="h-full rounded-lg border border-primary/20 bg-card/80 p-6 shadow-lg shadow-primary/10">
      <h3 className="font-headline text-xl font-semibold text-primary">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      {items && (
        <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-foreground">
          {items.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      )}
    </div>
  </div>
);

const Connector = () => (
    <div className="flex items-center justify-center">
        <ArrowRight className="h-12 w-12 text-muted-foreground transition-all group-hover:text-primary group-hover:scale-110" />
    </div>
);


export default function ArchitecturePage() {
  return (
    <main className="relative flex-1 overflow-auto p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-2">
          <h1 className="font-headline text-3xl font-semibold">System Architecture</h1>
          <p className="text-muted-foreground">
            A high-level overview of the components and data flow of the InsightAI application.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
            {/* Column 1: Frontend */}
            <div className="group flex flex-col">
                <ArchBox 
                    title="Frontend (Client)"
                    description="The user interface built with Next.js and React."
                    items={[
                        "UI Components (ShadCN)",
                        "State Management (React Context)",
                        "User Interactions & Forms",
                        "Calls Server Actions"
                    ]}
                />
            </div>
            
            <Connector />

            {/* Column 2: Backend */}
            <div className="group flex flex-col">
                <ArchBox
                    title="Backend (Server)"
                    description="The middle layer handling business logic and data orchestration."
                     items={[
                        "Next.js Server Actions",
                        "Acts as a bridge to AI flows",
                        "Handles data validation",
                        "Aggregates AI results"
                    ]}
                />
            </div>

            <Connector />

            {/* Column 3: AI Engine */}
            <div className="group flex flex-col">
                <ArchBox
                    title="AI Engine (Genkit)"
                    description="The core AI functionality powered by Genkit flows and tools."
                    items={[
                        "Defines AI Prompts & Models",
                        "Orchestrates complex AI tasks",
                        "Integrates with Tools (Web Search)",
                        "Calls Google AI Services"
                    ]}
                />
            </div>
        </div>

      </div>
    </main>
  );
}
