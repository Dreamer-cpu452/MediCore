import Image from "next/image";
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
import { medicines } from "@/lib/mock-data";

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

        <div className="grid gap-4 md:gap-6 lg:gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {medicines.map((medicine) => (
            <Card key={medicine.id} className="flex flex-col">
              {medicine.imageUrl && (
                <div className="relative w-full h-48">
                  <Image
                    src={medicine.imageUrl}
                    alt={medicine.name}
                    fill
                    className="object-contain rounded-t-lg p-2"
                    data-ai-hint="medicine pill"
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle>{medicine.name}</CardTitle>
                <CardDescription>{medicine.company}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="font-bold text-lg text-primary">{medicine.price}</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  View Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
