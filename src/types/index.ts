export type Medicine = {
  id: string;
  name: string;
  company: string;
  price: string;
  imageUrl: string;
};

export type Disease = {
  id: string;
  name: string;
  symptoms: string;
  imageUrl: string;
};

export type NewsArticle = {
  id: string;
  title: string;
  source: string;
  published_at: string;
  snippet: string;
  imageUrl: string;
};
