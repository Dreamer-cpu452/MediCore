import Image from "next/image";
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
import { latestNews } from "@/lib/mock-data";

export default function NewsPage() {
  return (
    <div className="flex flex-col w-full">
      <SiteHeader title="Health News" />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latestNews.map((article) => (
            <Card key={article.id} className="flex flex-col">
              <div className="relative w-full h-56">
                <Image
                  src={`${article.imageUrl}?random=${article.id}`}
                  alt={article.title}
                  fill
                  className="object-cover rounded-t-lg"
                  data-ai-hint="medical research"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">{article.title}</CardTitle>
                <CardDescription>
                  {article.source} - {article.published_at}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">
                  {article.snippet}
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  Read Full Article
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
