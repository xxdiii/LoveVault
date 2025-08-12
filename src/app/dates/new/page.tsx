
"use client"

import * as React from "react"
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";


export default function NewDatePage() {
    const [date, setDate] = React.useState<Date | undefined>(new Date());
    const router = useRouter();
    const { toast } = useToast();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically handle form submission, e.g., send data to an API
        console.log("Form submitted");
        toast({
            title: "Date Saved!",
            description: "Your new special date has been added.",
        });
        router.push("/dashboard");
    }

  return (
    <AppShell>
      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-headline font-bold">Add a Special Date</h1>
              <p className="text-muted-foreground">Record a new important day to remember.</p>
            </div>
          </div>
          
          <form onSubmit={handleSubmit}>
            <Card className="shadow-lg">
                <CardContent className="p-6 grid gap-6">
                    <div className="grid w-full gap-2">
                        <Label htmlFor="title">Date Name</Label>
                        <Input id="title" placeholder="e.g., Our Anniversary" required/>
                    </div>

                    <div className="grid w-full gap-2">
                        <Label htmlFor="date">Date</Label>
                            <Popover>
                            <PopoverTrigger asChild>
                            <Button
                                variant={"outline"}
                                className={cn(
                                "w-full justify-start text-left font-normal",
                                !date && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date ? format(date, "PPP") : <span>Pick a date</span>}
                            </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                            <Calendar
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                initialFocus
                            />
                            </PopoverContent>
                        </Popover>
                    </div>
                </CardContent>
                <CardFooter className="justify-end gap-2 p-6">
                    <Button variant="outline" asChild>
                        <Link href="/dashboard">Cancel</Link>
                    </Button>
                    <Button type="submit">Save Date</Button>
                </CardFooter>
            </Card>
          </form>

        </div>
      </main>
    </AppShell>
  );
}
