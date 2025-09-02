"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { LoaderCircle, Search, Pill } from "lucide-react";
import { searchMedicine } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const initialState = {
  data: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
          Searching...
        </>
      ) : (
        <>
          <Search className="mr-2" />
          Search
        </>
      )}
    </Button>
  );
}

export function MedicineSearch() {
  const [state, formAction] = useActionState(searchMedicine, initialState);

  return (
    <div className="space-y-6">
      <form action={formAction} className="flex items-center gap-2">
        <div className="relative flex-grow">
          <Pill className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            name="medicineName"
            placeholder="Search for medicines, e.g., Paracetamol"
            className="pl-10"
            required
          />
        </div>
        <SubmitButton />
      </form>

      {state?.error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}

      {state?.data && (
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-headline">{state.data.name}</CardTitle>
            {state.data.synonym && (
               <CardDescription>Also known as: {state.data.synonym}</CardDescription>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold">Composition</h3>
              <p className="text-muted-foreground">{state.data.composition}</p>
            </div>
             <div>
              <h3 className="font-semibold">Popular Brands</h3>
              <p className="text-muted-foreground">{state.data.brands.join(', ')}</p>
            </div>
            <div>
              <h3 className="font-semibold">Warnings</h3>
              <p className="text-muted-foreground">{state.data.warnings}</p>
            </div>
            <div>
              <h3 className="font-semibold">Expiry</h3>
               <p className="text-muted-foreground">{state.data.expiry || 'Not specified'}</p>
            </div>
            <div>
              <h3 className="font-semibold">Interactions</h3>
              <p className="text-muted-foreground">{state.data.interactions || 'No major interactions listed.'}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
