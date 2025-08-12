
"use client"

import * as React from "react"
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Calendar as CalendarIcon, Image as ImageIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";


export default function NewMemoryPage() {
    const [date, setDate] = React.useState<Date | undefined>(new Date());
    const router = useRouter();
    const { toast } = useToast();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically handle form submission, e.g., send data to an API
        console.log("Form submitted");
        toast({
            title: "Memory Saved!",
            description: "Your new memory has been added to the vault.",
        });
        router.push("/memories");
    }

  return (
    <AppShell>
      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-headline font-bold">Add a New Memory</h1>
              <p className="text-muted-foreground">Fill in the details of your special moment.</p>
            </div>
          </div>
          
          <form onSubmit={handleSubmit}>
            <Card className="shadow-lg">
                <CardContent className="p-6 grid gap-6">
                    <div className="grid w-full gap-2">
                        <Label htmlFor="title">Title</Label>
                        <Input id="title" placeholder="e.g., Our first road trip" required/>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                        <div className="grid w-full gap-2">
                            <Label htmlFor="category">Category</Label>
                            <Select required>
                                <SelectTrigger id="category">
                                    <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Trips">Trips</SelectItem>
                                    <SelectItem value="Anniversaries">Anniversaries</SelectItem>
                                    <SelectItem value="Random Days">Random Days</SelectItem>
                                    <SelectItem value="Milestones">Milestones</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                     <div className="grid w-full gap-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" placeholder="Describe your memory..." rows={6}/>
                    </div>

                     <div className="grid w-full gap-2">
                        <Label htmlFor="picture">Picture</Label>
                        <div className="flex items-center justify-center w-full">
                            <Label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-secondary/50 hover:bg-secondary/80 border-border">
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <ImageIcon className="w-8 h-8 mb-4 text-muted-foreground" />
                                    <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                    <p className="text-xs text-muted-foreground">PNG, JPG or GIF (MAX. 800x400px)</p>
                                </div>
                                <Input id="dropzone-file" type="file" className="hidden" />
                            </Label>
                        </div> 
                    </div>


                </CardContent>
                <CardFooter className="justify-end gap-2 p-6">
                    <Button variant="outline" asChild>
                        <Link href="/memories">Cancel</Link>
                    </Button>
                    <Button type="submit">Save Memory</Button>
                </CardFooter>
            </Card>
          </form>

        </div>
      </main>
    </AppShell>
  );
}
