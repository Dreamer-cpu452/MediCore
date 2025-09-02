import { SiteHeader } from "@/components/layout/header";
import { MedicineSearch } from "./medicine-search";

export default function MedicinesPage() {
  return (
    <div className="flex flex-col w-full">
      <SiteHeader title="Medicine Database" />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <MedicineSearch />
      </main>
    </div>
  );
}
