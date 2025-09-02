"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Bot, LoaderCircle, User } from "lucide-react";
import { getPrecautions } from "./actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const initialState = {
  data: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        "Get Precautions"
      )}
    </Button>
  );
}

export function PrecautionsForm() {
  const [state, formAction] = useActionState(getPrecautions, initialState);

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <div className="flex items-start gap-3">
            <span className="p-2 bg-primary/10 rounded-full border border-primary/20">
              <User className="h-6 w-6 text-primary" />
            </span>
            <div>
              <CardTitle>Your Health Data</CardTitle>
              <CardDescription>
                Describe your health status, including medical history, symptoms, and
                lifestyle. The more detail you provide, the better the advice.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <div className="grid w-full gap-1.5">
              <Label htmlFor="healthData">Health Description</Label>
              <Textarea
                placeholder="e.g., I am a 45-year-old male with a history of high blood pressure, currently on Lisinopril. I've been experiencing mild joint pain..."
                id="healthData"
                name="healthData"
                rows={6}
                required
              />
            </div>
            {state?.error && !state.data && (
              <p className="text-sm text-destructive">{state.error}</p>
            )}
            <div className="flex justify-end">
              <SubmitButton />
            </div>
          </form>
        </CardContent>
      </Card>

      {state?.error && state.data === null && (
         <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            {state.error}
          </AlertDescription>
        </Alert>
      )}

      {state?.data && (
        <Card className="border-primary bg-primary/5">
          <CardHeader>
            <div className="flex items-start gap-3">
              <span className="p-2 bg-primary/10 rounded-full border border-primary/20">
                <Bot className="h-6 w-6 text-primary" />
              </span>
              <div>
                <CardTitle>AI-Generated Health Precautions</CardTitle>
                <CardDescription>
                  Based on the information you provided, here are some
                  personalized precautions. This is not medical advice.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm prose-invert max-w-none text-foreground">
              {state.data.split('\n').map((line, index) => {
                // Simple parsing for markdown-like text
                if (line.startsWith('* ')) {
                  return <li key={index} className="ml-4 list-disc">{line.substring(2)}</li>;
                }
                if (line.match(/^###\s/)) {
                  return <h3 key={index} className="font-headline text-lg mt-4 mb-2">{line.replace(/^###\s/, '')}</h3>
                }
                if (line.match(/^##\s/)) {
                  return <h2 key={index} className="font-headline text-xl mt-6 mb-2">{line.replace(/^##\s/, '')}</h2>
                }
                return <p key={index}>{line}</p>;
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
