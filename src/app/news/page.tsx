import { NewsSection } from '@/components/page/news-section';

export default async function NewsPage() {
  return (
    <div className="flex flex-col w-full">
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <h1 className="font-headline text-2xl font-semibold md:text-3xl mb-6">
          Health News
        </h1>
        <NewsSection />
      </main>
    </div>
  );
}
