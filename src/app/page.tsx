import Link from 'next/link';
import {
  ArrowRight,
  Newspaper,
  Pill,
  Search,
  ShieldCheck,
  Biohazard,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { SiteHeader } from '@/components/layout/header';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <SiteHeader />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-3xl">
                Welcome to MediCore Hub
              </CardTitle>
              <CardDescription>
                Your central hub for medical information and personalized health
                insights.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Search for medicines, learn about diseases, stay updated with the
                latest health news, and get personalized precautions based on your
                health data.
              </p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Pill className="text-primary" />
                  <CardTitle>Medicine Search</CardTitle>
                </div>
                <CardDescription>
                  Find detailed information about any medicine.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search for Paracetamol..." className="pl-10" />
                  </div>
                  <Link href="/medicines" passHref>
                    <Button variant="outline" className="mt-4 w-full">
                      Go to Medicine Database <ArrowRight className="ml-2" />
                    </Button>
                  </Link>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Biohazard className="text-primary" />
                  <CardTitle>Disease Info</CardTitle>
                </div>
                <CardDescription>
                  Access comprehensive details about diseases.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search for Influenza..." className="pl-10" />
                  </div>
                  <Link href="/diseases" passHref>
                    <Button variant="outline" className="mt-4 w-full">
                      Explore Disease Library <ArrowRight className="ml-2" />
                    </Button>
                  </Link>
                </form>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gradient-to-r from-primary/80 to-primary">
            <CardHeader>
              <div className="flex items-center gap-2 text-primary-foreground">
                <ShieldCheck />
                <CardTitle className="text-primary-foreground">
                  Personalized Precautions
                </CardTitle>
              </div>
              <CardDescription className="text-primary-foreground/80">
                Use our AI-powered tool to get health advice tailored just for
                you.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/precautions" passHref>
                <Button variant="secondary">
                  Get Your Precautions <ArrowRight className="ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <div>
            <div className="flex items-center gap-2 mb-4">
              <Newspaper className="text-primary" />
              <h2 className="font-headline text-2xl">Latest Health News</h2>
            </div>
            <div className="border rounded-lg p-4">
              <p className="text-muted-foreground text-center">
                Live trending news will be displayed here. Go to the news page to see it.
              </p>
            </div>
            <div className="text-center mt-4">
              <Link href="/news" passHref>
                <Button variant="link">View all news</Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
