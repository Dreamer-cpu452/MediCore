import { SiteHeader } from "@/components/layout/header";
import { PrecautionsForm } from "./precautions-form";

export default function PrecautionsPage() {
  return (
    <div className="flex flex-col w-full">
      <SiteHeader title="Personalized Precautions" />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
          <PrecautionsForm />
        </div>
      </main>
    </div>
  );
}
