"use server";

import { NewsArticle } from "@/types";
import axios from "axios";
import { formatDistanceToNow } from 'date-fns';

type NewsApiArticle = {
  title: string;
  description: string;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  source: {
    name: string;
    url: string;
  };
};

type NewsApiResponse = {
  status: string;
  totalResults: number;
  articles: NewsApiArticle[];
};

export async function getNews(): Promise<{ news: NewsArticle[], warning?: string, error?: string }> {
  try {
    const apiKey = "7dbc899c87d646efbefa39f59c12e369";
    const url = `https://newsapi.org/v2/top-headlines?country=in&category=health&pageSize=10&apiKey=${apiKey}`;
    
    const response = await axios.get<NewsApiResponse>(url);

    if (response.data.status !== 'ok' || !response.data.articles || response.data.articles.length === 0) {
      return { news: [], warning: "No health news found for India." };
    }
    
    const formattedNews: NewsArticle[] = response.data.articles.map((article) => ({
      id: article.url,
      title: article.title,
      source: article.source.name,
      published_at: formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true }),
      snippet: article.description,
      articleUrl: article.url,
    }));
    
    return { news: formattedNews };

  } catch (error) {
    console.error("Error fetching health news:", error);
    // Axios wraps the error, let's check if it's an API error with a message
    if (axios.isAxiosError(error) && error.response?.data?.message) {
       return { news: [], error: `Failed to fetch health news: ${error.response.data.message}` };
    }
    return { news: [], error: "Failed to fetch health news. Please check your network or API key." };
  }
}
