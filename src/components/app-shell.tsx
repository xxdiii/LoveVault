"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Camera,
  Target,
  Lightbulb,
  LogOut,
} from "lucide-react";
import { NexusBondIcon } from "./icons";

const menuItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/memories", label: "Memory Vault", icon: Camera },
  { href: "/goals", label: "Shared Goals", icon: Target },
  { href: "/date-ideas", label: "Date Ideas", icon: Lightbulb },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    // Simulate logout
    router.push('/');
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <NexusBondIcon className="w-8 h-8 text-primary" />
            <span className="font-semibold text-lg font-headline">NexusBond</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} passHref>
                  <SidebarMenuButton
                    isActive={pathname.startsWith(item.href)}
                    asChild
                    tooltip={{children: item.label, side: "right"}}
                  >
                    <div>
                      <item.icon />
                      <span>{item.label}</span>
                    </div>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <SidebarSeparator />
          <div className="flex flex-col gap-2 p-2">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src="https://placehold.co/40x40.png" alt="Alex" data-ai-hint="profile person" />
                <AvatarFallback>A</AvatarFallback>
              </Avatar>
              <div className="flex-1 overflow-hidden">
                <p className="font-semibold truncate">Alex & Jamie</p>
                <p className="text-xs text-muted-foreground truncate">alex.jamie@example.com</p>
              </div>
            </div>
             <Button variant="ghost" className="justify-start w-full" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Logout</span>
            </Button>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 backdrop-blur-lg px-4 md:hidden">
          <SidebarTrigger />
           <div className="flex items-center gap-2">
             <NexusBondIcon className="w-6 h-6 text-primary" />
            <span className="font-semibold text-lg font-headline">NexusBond</span>
           </div>
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
