"use server";

import { NewsArticle } from "@/types";
import axios from "axios";
import { formatDistanceToNow } from 'date-fns';

type NewsApiResponse = {
  status: string;
  totalResults: number;
  articles: {
    source: {
      id: string | null;
      name: string;
    };
    author: string | null;
    title: string;
    description: string | null;
    url: string;
    urlToImage: string | null;
    publishedAt: string;
    content: string | null;
  }[];
};

export async function getNews(): Promise<NewsArticle[]> {
  try {
    const response = await axios.get<NewsApiResponse>(
      "https://newsapi.org/v2/top-headlines",
      {
        params: {
          country: "in",
          category: "health",
          apiKey: "7dbc899c87d646efbefa39f59c12e369",
        },
      }
    );

    if (response.data.status !== "ok") {
      console.error("NewsAPI request failed:", response.data);
      return [];
    }
    
    return response.data.articles.map((article) => ({
      id: article.url,
      title: article.title,
      source: article.source.name,
      published_at: formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true }),
      snippet: article.description || "No description available.",
      articleUrl: article.url,
    }));
  } catch (error) {
    console.error("Error fetching health news:", error);
    return [];
  }
}
