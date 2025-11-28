'use client';

import { useFormState } from 'react-dom';
import { handleBatching } from './actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function BatchingPage() {
  const [state, formAction] = useFormState(handleBatching, null);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.error,
      });
    }
  }, [state, toast]);

  return (
    <div className="grid gap-6">
      <Card>
        <form action={formAction}>
          <CardHeader>
            <CardTitle>AI Transaction Batching</CardTitle>
            <CardDescription>
              Provide pending transactions, gas price, and rules to get an optimal batching strategy from our AI.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="transactions">Pending Transactions</Label>
              <Textarea
                id="transactions"
                name="transactions"
                placeholder="Enter each transaction hash on a new line, e.g., 0x123...&#10;0x456...&#10;0x789..."
                rows={5}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="currentGasPrice">Current Gas Price (Gwei)</Label>
              <Input
                id="currentGasPrice"
                name="currentGasPrice"
                type="number"
                placeholder="e.g., 25"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="batchingRules">Batching Rules</Label>
              <Textarea
                id="batchingRules"
                name="batchingRules"
                placeholder="e.g., Batch transactions of the same type. Max 5 transactions per batch. Prioritize high-value transfers."
                rows={3}
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>
      
      {state?.result && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="text-primary" /> AI Batching Recommendation
            </CardTitle>
            <CardDescription>Based on your input, here is the optimal strategy.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div>
              <Label className="text-muted-foreground">Recommended Strategy</Label>
              <p className="font-medium">{state.result.batchingStrategy}</p>
            </div>
            <div>
              <Label className="text-muted-foreground">Estimated Gas Savings</Label>
              <p className="font-medium text-accent-foreground">{state.result.estimatedGasSavings} Gwei</p>
            </div>
            <div>
              <Label className="text-muted-foreground">Batched Transactions</Label>
              <div className="mt-1 rounded-md border bg-muted p-3 text-sm font-mono">
                {state.result.batchedTransactions.map((tx, i) => <div key={i}>{tx}</div>)}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function SubmitButton() {
    // useFormStatus is not available in React 18.2, using a workaround
    // This component will not have pending state, but will allow form submission.
    // When Next.js upgrades to a React version with useFormStatus, this can be improved.
    return (
        <Button type="submit" className="w-full sm:w-auto">
            Generate Strategy
        </Button>
    )
}
