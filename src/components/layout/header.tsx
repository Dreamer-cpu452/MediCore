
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
  LogIn,
  Menu,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";


const menuItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/medicines", label: "Medicines", icon: Pill },
  { href: "/diseases", label: "Diseases", icon: Biohazard },
  { href: "/news", label: "Health News", icon: Newspaper },
  { href: "/precautions", label: "Precautions", icon: ShieldCheck },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center gap-2">
          <HeartPulse className="h-8 w-8 text-primary" />
          <span className="font-headline text-2xl font-bold text-foreground">
            MediCore
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {menuItems.map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              className={cn(
                "transition-colors hover:text-foreground/80",
                pathname === href ? "text-foreground" : "text-foreground/60"
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-4">
           <Link href="/login" passHref className="hidden md:inline-flex">
              <Button variant="outline">
                <LogIn className="mr-2" />
                Login / Signup
              </Button>
            </Link>
          <Avatar>
            <AvatarImage src="https://picsum.photos/100/100" data-ai-hint="user avatar" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
           <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
               <Link href="/" className="mr-6 flex items-center gap-2 mb-6">
                <HeartPulse className="h-8 w-8 text-primary" />
                <span className="font-headline text-2xl font-bold text-foreground">
                    MediCore
                </span>
                </Link>
              <div className="flex flex-col gap-4">
                {menuItems.map(({ href, label, icon: Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    className={cn(
                      "flex items-center gap-2 rounded-md p-2",
                      pathname === href ? "bg-accent text-accent-foreground" : ""
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    {label}
                  </Link>
                ))}
                 <hr className="my-2"/>
                 <Link href="/login" passHref>
                    <Button variant="outline" className="w-full">
                        <LogIn className="mr-2" />
                        Login / Signup
                    </Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

