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
import { diseases } from "@/lib/mock-data";

export default function DiseasesPage() {
  return (
    <div className="flex flex-col w-full">
      <SiteHeader title="Disease Information" />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search for diseases, symptoms..."
              className="pl-10 max-w-lg"
            />
          </div>
        </div>

        <div className="grid gap-4 md:gap-6 lg:gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {diseases.map((disease) => (
            <Card key={disease.id} className="flex flex-col">
              {disease.imageUrl && (
                <div className="relative w-full h-48">
                  <Image
                    src={disease.imageUrl}
                    alt={disease.name}
                    fill
                    className="object-contain rounded-t-lg p-2"
                    data-ai-hint="medical illustration"
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle>{disease.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">Symptoms: </span>
                  {disease.symptoms}
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  Learn More
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
