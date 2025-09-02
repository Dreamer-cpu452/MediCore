import { SiteHeader } from "@/components/layout/header";
import { DiseaseSearch } from "./disease-search";

export default function DiseasesPage() {
  return (
    <div className="flex flex-col w-full">
      <SiteHeader title="Disease Information" />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <DiseaseSearch />
      </main>
    </div>
  );
}
