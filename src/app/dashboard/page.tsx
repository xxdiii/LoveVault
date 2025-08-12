import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { PlusCircle, ArrowRight, Gift, Users, CalendarDays, Archive, TrendingUp, Target, Lightbulb } from "lucide-react";
import Link from 'next/link';

const stats = [
  {
    title: "Days Together",
    value: "1,204",
    icon: TrendingUp,
    description: "A journey of a thousand miles...",
  },
  {
    title: "Memories Saved",
    value: "87",
    icon: Archive,
    description: "Every moment captured.",
  },
];

const quickLinks = [
    { title: "Memory Vault", description: "Revisit your favorite moments.", href: "/memories", icon: CalendarDays},
    { title: "Shared Goals", description: "Dream and achieve together.", href: "/goals", icon: Target},
    { title: "Date Ideas", description: "Spark your next adventure.", href: "/date-ideas", icon: Lightbulb},
]

const upcomingDates = [
    { name: "Jamie's Birthday", date: "August 15, 2024", daysLeft: "21 days" },
    { name: "Our Anniversary", date: "September 1, 2024", daysLeft: "38 days" },
    { name: "First Kiss", date: "September 22, 2024", daysLeft: "59 days" },
]

export default function DashboardPage() {
  return (
    <AppShell>
      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 bg-background/90">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-headline font-bold">Welcome Back, Alex!</h1>
              <p className="text-muted-foreground">Here's your relationship snapshot.</p>
            </div>
            <Button asChild>
              <Link href="/memories/new">
                <PlusCircle className="mr-2 h-4 w-4" />
                Add a Memory
              </Link>
            </Button>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {stats.map((stat) => (
                    <Card key={stat.title} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                            <stat.icon className="w-4 h-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-4xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground">{stat.description}</p>
                        </CardContent>
                    </Card>
                ))}
              </div>

              {/* Quick Links */}
              <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <CardTitle>Your Space</CardTitle>
                  <CardDescription>Quickly access your shared spaces.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {quickLinks.map((link) => (
                    <Link href={link.href} key={link.title} className="block">
                      <div className="flex items-center p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                        <link.icon className="h-8 w-8 text-primary mr-4"/>
                        <div className="flex-1">
                          <h3 className="font-semibold">{link.title}</h3>
                          <p className="text-sm text-muted-foreground">{link.description}</p>
                        </div>
                        <ArrowRight className="h-5 w-5 text-muted-foreground"/>
                      </div>
                    </Link>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Couple Profile */}
              <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="flex -space-x-4">
                    <Avatar className="w-16 h-16 border-4 border-card">
                      <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="profile person" />
                      <AvatarFallback>A</AvatarFallback>
                    </Avatar>
                     <Avatar className="w-16 h-16 border-4 border-card">
                      <AvatarImage src="https://placehold.co/101x101.png" data-ai-hint="profile person" />
                      <AvatarFallback>J</AvatarFallback>
                    </Avatar>
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-headline">Alex & Jamie</CardTitle>
                    <CardDescription>Anniversary: Sept 1, 2021</CardDescription>
                  </div>
                </CardHeader>
              </Card>

              {/* Upcoming Dates */}
              <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <CardTitle>Upcoming Dates</CardTitle>
                  <CardDescription>Never miss a special day.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {upcomingDates.map((item, index) => (
                        <li key={item.name} className="flex items-center gap-4">
                            <div className="bg-accent/20 text-accent p-3 rounded-full">
                                <Gift className="h-5 w-5" />
                            </div>
                            <div className="flex-1">
                                <p className="font-semibold">{item.name}</p>
                                <p className="text-sm text-muted-foreground">{item.date}</p>
                            </div>
                            <span className="text-sm font-medium text-primary">{item.daysLeft}</span>
                        </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full mt-4" asChild>
                    <Link href="/dates/new">Add New Date</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </AppShell>
  );
}
