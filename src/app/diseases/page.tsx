import { Search } from "lucide-react";
import { SiteHeader } from "@/components/layout/header";
import { Input } from "@/components/ui/input";

export default function DiseasesPage() {
  return (
    <div className="flex flex-col w-full">
      <SiteHeader title="Disease Information" />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search for diseases, symptoms..."
              className="pl-10 max-w-lg"
            />
          </div>
        </div>

        <div className="border rounded-lg p-4">
          <p className="text-muted-foreground text-center">
            Disease information from WHO/NIH/ICMR/CDC datasets and live data from Disease.sh will appear here.
          </p>
        </div>
      </main>
    </div>
  );
}
