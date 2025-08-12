import { AppShell } from "@/components/app-shell";
import { DateIdeaGenerator } from "@/components/date-ideas/date-idea-generator";

export default function DateIdeasPage() {
  return (
    <AppShell>
      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-headline font-bold">AI Date Idea Generator</h1>
              <p className="text-muted-foreground">Find your next perfect date, powered by AI.</p>
            </div>
          </div>
          <DateIdeaGenerator />
        </div>
      </main>
    </AppShell>
  );
}
