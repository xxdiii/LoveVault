import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { PlusCircle, Target, CheckCircle2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const goals = [
  { id: 1, title: "Travel to Japan", description: "Explore Tokyo, Kyoto, and Osaka. Try authentic ramen.", completed: false },
  { id: 2, title: "Learn to Salsa Dance", description: "Take a 6-week course together.", completed: true },
  { id: 3, title: "Save for a house deposit", description: "Set aside a fixed amount every month.", completed: false },
  { id: 4, "title": "Run a 10K race together", "description": "Train for and complete a local 10K event.", "completed": false },
  { id: 5, "title": "Build a piece of furniture", "description": "Assemble an IKEA bookshelf... or something more ambitious.", "completed": true },
  { id: 6, "title": "Read 5 books together", "description": "Pick 5 books and discuss them.", "completed": false },
];

export default function GoalsPage() {
  const completedGoals = goals.filter(g => g.completed).length;
  const progressPercentage = (completedGoals / goals.length) * 100;

  return (
    <AppShell>
      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-headline font-bold">Shared Goals & Bucket List</h1>
              <p className="text-muted-foreground">Dream, plan, and achieve together.</p>
            </div>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add New Goal
            </Button>
          </div>
          
          <Card className="mb-8 shadow-lg">
            <CardHeader>
              <CardTitle>Our Progress</CardTitle>
              <CardDescription>You've completed {completedGoals} of {goals.length} goals. Keep it up!</CardDescription>
            </CardHeader>
            <CardContent>
                <Progress value={progressPercentage} className="h-3" />
            </CardContent>
          </Card>


          <div className="space-y-4">
            {goals.map((goal) => (
              <Card key={goal.id} className={`shadow-md hover:shadow-lg transition-shadow duration-300 ${goal.completed ? 'bg-secondary/60' : ''}`}>
                <CardContent className="p-4 flex items-start gap-4">
                  <Checkbox id={`goal-${goal.id}`} className="mt-1 h-5 w-5" checked={goal.completed} />
                  <div className="grid gap-1.5 flex-1">
                    <label
                      htmlFor={`goal-${goal.id}`}
                      className={`font-semibold text-lg leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${goal.completed ? 'line-through text-muted-foreground' : ''}`}
                    >
                      {goal.title}
                    </label>
                    <p className={`text-sm text-muted-foreground ${goal.completed ? 'line-through' : ''}`}>{goal.description}</p>
                  </div>
                   {goal.completed && <CheckCircle2 className="h-6 w-6 text-green-500"/>}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </AppShell>
  );
}
