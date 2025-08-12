
"use client";

import { useFormStatus } from "react-dom";
import { useActionState, useEffect, useRef } from "react";
import { generateDateIdeasAction } from "@/app/date-ideas/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Wand2, PartyPopper, Bot } from "lucide-react";
import { Skeleton } from "../ui/skeleton";
import { useToast } from "@/hooks/use-toast";

const initialState = {
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Bot className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Generate Ideas
        </>
      )}
    </Button>
  );
}

export function DateIdeaGenerator() {
  const [state, formAction] = useActionState(generateDateIdeasAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.message !== "Here are some ideas!") {
        toast({
            title: "Something went wrong",
            description: state.message,
            variant: "destructive",
        })
    }
    if (state.ideas) {
        formRef.current?.reset();
    }
  }, [state, toast]);


  return (
    <div>
      <Card className="shadow-lg">
        <form ref={formRef} action={formAction}>
          <CardHeader>
            <CardTitle>Tell Us About Yourselves</CardTitle>
            <CardDescription>
              The more details you provide, the better the suggestions will be.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid w-full gap-2">
              <Label htmlFor="userPreferences">Your Preferences</Label>
              <Textarea
                id="userPreferences"
                name="userPreferences"
                placeholder="e.g., We love quiet evenings, Italian food, live music, and have a budget of around $100. We prefer indoor activities."
                rows={4}
                required
              />
            </div>
            <div className="grid w-full gap-2">
              <Label htmlFor="pastActivities">Past Activities You've Enjoyed</Label>
              <Textarea
                id="pastActivities"
                name="pastActivities"
                placeholder="e.g., We enjoyed the jazz club downtown, the picnic at the park, and the pottery class we took last month."
                rows={4}
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      {useFormStatus().pending && (
        <div className="mt-8">
            <h2 className="text-2xl font-headline font-bold mb-4">Generating magical ideas...</h2>
            <div className="space-y-4">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
            </div>
        </div>
      )}


      {state.ideas && state.ideas.length > 0 && (
        <div className="mt-8">
            <h2 className="text-2xl font-headline font-bold mb-4">Your Next Adventure Awaits!</h2>
            <div className="space-y-4">
                {state.ideas.map((idea, index) => (
                    <Card key={index} className="shadow-md hover:shadow-lg transition-shadow duration-300">
                        <CardContent className="p-6 flex items-start gap-4">
                            <div className="bg-primary/10 text-primary p-3 rounded-full mt-1">
                                <PartyPopper className="h-6 w-6" />
                            </div>
                            <p className="flex-1 text-lg">{idea}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      )}
    </div>
  );
}
