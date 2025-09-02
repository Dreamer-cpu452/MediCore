import Link from "next/link";
import { SiteHeader } from "@/components/layout/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getNews } from "./actions";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default async function NewsPage() {
  const articles = await getNews();

  return (
    <div className="flex flex-col w-full">
      <SiteHeader title="Health News" />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        {articles.length > 0 ? (
          <div className="grid gap-6">
            {articles.map((article) => (
              <Card key={article.id}>
                <CardHeader>
                  <CardTitle className="text-xl">{article.title}</CardTitle>
                  <CardDescription>
                    {article.source} &middot; {article.published_at}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{article.snippet}</p>
                  <Button asChild variant="link" className="px-0 mt-4">
                    <Link href={article.articleUrl} target="_blank" rel="noopener noreferrer">
                      Read More <ArrowRight className="ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="border rounded-lg p-4">
            <p className="text-muted-foreground text-center">
              Could not fetch news at this time. Please try again later.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
