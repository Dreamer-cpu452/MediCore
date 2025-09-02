import Link from "next/link";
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
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default async function NewsPage() {
  const { news, warning, error } = await getNews();

  return (
    <div className="flex flex-col w-full">
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
         <h1 className="font-headline text-2xl font-semibold md:text-3xl mb-6">
          Health News
        </h1>
        {error && (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        {warning && (
            <Alert>
                <AlertTitle>No News</AlertTitle>
                <AlertDescription>{warning}</AlertDescription>
            </Alert>
        )}
        {!error && !warning && news.length > 0 && (
          <div className="grid gap-6">
            {news.map((article) => (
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
        )}
         {!error && !warning && news.length === 0 && (
          <div className="border rounded-lg p-4">
            <p className="text-muted-foreground text-center">
              No news available at this time.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
