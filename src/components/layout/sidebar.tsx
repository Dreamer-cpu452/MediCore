"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HeartPulse,
  LayoutDashboard,
  Newspaper,
  Pill,
  ShieldCheck,
  Biohazard,
  LogIn
} from "lucide-react";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

const menuItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/medicines", label: "Medicines", icon: Pill },
  { href: "/diseases", label: "Diseases", icon: Biohazard },
  { href: "/news", label: "Health News", icon: Newspaper },
  { href: "/precautions", label: "Precautions", icon: ShieldCheck },
];

export function SiteSidebar() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
          <HeartPulse className="h-8 w-8 text-primary" />
          <h1 className="font-headline text-2xl font-bold text-foreground">
            MediCore
          </h1>
        </Link>
      </SidebarHeader>
      <SidebarMenu className="flex-1 p-2">
        {menuItems.map(({ href, label, icon: Icon }) => (
          <SidebarMenuItem key={href}>
            <Link href={href} passHref>
              <SidebarMenuButton
                className="font-medium"
                isActive={pathname === href}
              >
                <Icon className="h-5 w-5" />
                <span>{label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
         <SidebarMenuItem>
            <Link href="/login" passHref>
              <SidebarMenuButton
                className="font-medium"
                isActive={pathname === "/login"}
              >
                <LogIn className="h-5 w-5" />
                <span>Login / Signup</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
      </SidebarMenu>
      <SidebarFooter className="p-4">
        <div className="rounded-lg bg-card p-4 text-center">
            <h3 className="font-semibold text-card-foreground">Stay Informed</h3>
            <p className="text-sm text-muted-foreground mt-2">
                Subscribe to our newsletter for the latest health updates.
            </p>
            <Button size="sm" className="w-full mt-4">Subscribe</Button>
        </div>
      </SidebarFooter>
    </>
  );
}
