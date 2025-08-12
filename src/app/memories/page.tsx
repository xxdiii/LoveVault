import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlusCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const memories = [
  { id: 1, title: "Beach Trip to Bali", date: "2024-03-15", category: "Trips", image: "https://placehold.co/600x400.png", hint: "beach trip" },
  { id: 2, title: "Our 3rd Anniversary Dinner", date: "2024-09-01", category: "Anniversaries", image: "https://placehold.co/600x401.png", hint: "anniversary dinner" },
  { id: 3, title: "Spontaneous Hike", date: "2024-05-20", category: "Random Days", image: "https://placehold.co/600x402.png", hint: "mountain hike" },
  { id: 4, title: "Cooking class", date: "2024-02-10", category: "Random Days", image: "https://placehold.co/600x403.png", hint: "cooking couple" },
  { id: 5, title: "Paris Vacation", date: "2023-11-22", category: "Trips", image: "https://placehold.co/600x404.png", hint: "paris eiffel" },
  { id: 6, title: "First Anniversary", date: "2022-09-01", category: "Anniversaries", image: "https://placehold.co/600x405.png", hint: "couple celebration" },
];

const categories = ["All", "Trips", "Anniversaries", "Random Days"];

export default function MemoriesPage() {
  return (
    <AppShell>
      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-headline font-bold">Memory Vault</h1>
              <p className="text-muted-foreground">Your collection of shared moments.</p>
            </div>
            <Button asChild>
              <Link href="/memories/new">
                <PlusCircle className="mr-2 h-4 w-4" />
                Add New Memory
              </Link>
            </Button>
          </div>

          <Tabs defaultValue="All" className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 mb-6">
              {categories.map((category) => (
                <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
              ))}
            </TabsList>

            {categories.map((category) => (
              <TabsContent key={category} value={category}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {memories
                    .filter((m) => category === "All" || m.category === category)
                    .map((memory) => (
                      <Card key={memory.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group">
                        <CardHeader className="p-0">
                          <div className="aspect-video overflow-hidden">
                            <Image
                              src={memory.image}
                              alt={memory.title}
                              width={600}
                              height={400}
                              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                              data-ai-hint={memory.hint}
                            />
                          </div>
                        </CardHeader>
                        <CardContent className="p-4">
                          <CardTitle className="font-headline text-xl">{memory.title}</CardTitle>
                        </CardContent>
                        <CardFooter className="p-4 pt-0">
                            <p className="text-sm text-muted-foreground">{memory.date}</p>
                        </CardFooter>
                      </Card>
                    ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </main>
    </AppShell>
  );
}
