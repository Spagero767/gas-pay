'use server';

/**
 * @fileOverview A flow that uses an LLM to analyze pending transactions and determine optimal batching strategies.
 *
 * - batchTransactionsWithLLM - A function that handles the transaction batching process.
 * - BatchTransactionsWithLLMInput - The input type for the batchTransactionsWithLLM function.
 * - BatchTransactionsWithLLMOutput - The return type for the batchTransactionsWithLLM function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BatchTransactionsWithLLMInputSchema = z.object({
  transactions: z.array(z.string()).describe('An array of pending transactions.'),
  currentGasPrice: z.number().describe('The current gas price.'),
  batchingRules: z.string().describe('Predefined rules for batching transactions.'),
});
export type BatchTransactionsWithLLMInput = z.infer<typeof BatchTransactionsWithLLMInputSchema>;

const BatchTransactionsWithLLMOutputSchema = z.object({
  batchingStrategy: z.string().describe('The recommended batching strategy based on the LLM analysis.'),
  estimatedGasSavings: z.number().describe('The estimated gas savings from batching.'),
  batchedTransactions: z.array(z.string()).describe('The transactions batched based on the strategy.'),
});
export type BatchTransactionsWithLLMOutput = z.infer<typeof BatchTransactionsWithLLMOutputSchema>;

export async function batchTransactionsWithLLM(input: BatchTransactionsWithLLMInput): Promise<BatchTransactionsWithLLMOutput> {
  return batchTransactionsWithLLMFlow(input);
}

const batchTransactionsPrompt = ai.definePrompt({
  name: 'batchTransactionsPrompt',
  input: {schema: BatchTransactionsWithLLMInputSchema},
  output: {schema: BatchTransactionsWithLLMOutputSchema},
  prompt: `You are an expert in blockchain technology, specializing in gas optimization.

You will analyze the provided transactions, current gas price, and batching rules to determine the optimal batching strategy.

Transactions: {{{transactions}}}
Current Gas Price: {{{currentGasPrice}}}
Batching Rules: {{{batchingRules}}}

Based on this information, recommend a batching strategy, estimate the gas savings, and provide the batched transactions.

Consider factors like transaction types, gas limits, and potential conflicts when creating the batching strategy.

Ensure that the proposed strategy adheres to the provided batching rules.

Output should be structured JSON that conforms to the following schema:
${JSON.stringify(BatchTransactionsWithLLMOutputSchema.describe(''))}`,
});

const batchTransactionsWithLLMFlow = ai.defineFlow(
  {
    name: 'batchTransactionsWithLLMFlow',
    inputSchema: BatchTransactionsWithLLMInputSchema,
    outputSchema: BatchTransactionsWithLLMOutputSchema,
  },
  async input => {
    const {output} = await batchTransactionsPrompt(input);
    return output!;
  }
);
