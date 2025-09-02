import { SiteHeader } from "@/components/layout/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function NewsPage() {
  return (
    <div className="flex flex-col w-full">
      <SiteHeader title="Health News" />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <div className="border rounded-lg p-4">
          <p className="text-muted-foreground text-center">
            Live news from NewsAPI (India) will be displayed here.
          </p>
        </div>
      </main>
    </div>
  );
}
