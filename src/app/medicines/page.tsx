import { Search } from "lucide-react";
import { SiteHeader } from "@/components/layout/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function MedicinesPage() {
  return (
    <div className="flex flex-col w-full">
      <SiteHeader title="Medicine Database" />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search for medicines, compositions, brands..."
              className="pl-10 max-w-lg"
            />
          </div>
        </div>

        <div className="border rounded-lg p-4">
          <p className="text-muted-foreground text-center">
            Search results from RxNorm and OpenFDA will be displayed here.
          </p>
        </div>
      </main>
    </div>
  );
}
