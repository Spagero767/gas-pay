'use server';

import { batchTransactionsWithLLM, BatchTransactionsWithLLMOutput } from '@/ai/flows/batch-transactions-llm';
import { z } from 'zod';

const FormSchema = z.object({
  transactions: z.string().min(1, 'Please enter at least one transaction.'),
  currentGasPrice: z.coerce.number().positive('Gas price must be a positive number.'),
  batchingRules: z.string().min(10, 'Please provide some batching rules.'),
});

type State = {
  error?: string | null;
  result?: BatchTransactionsWithLLMOutput | null;
} | null;

export async function handleBatching(prevState: State, formData: FormData): Promise<State> {
  try {
    const rawFormData = {
      transactions: formData.get('transactions'),
      currentGasPrice: formData.get('currentGasPrice'),
      batchingRules: formData.get('batchingRules'),
    };

    const validatedFields = FormSchema.safeParse(rawFormData);

    if (!validatedFields.success) {
      return {
        error: validatedFields.error.errors.map((e) => e.message).join(', '),
      };
    }

    const { transactions, currentGasPrice, batchingRules } = validatedFields.data;
    
    const transactionList = transactions.split('\n').map(tx => tx.trim()).filter(tx => tx);

    if (transactionList.length === 0) {
        return { error: 'Transaction list is empty.' };
    }

    const aiInput = {
      transactions: transactionList,
      currentGasPrice,
      batchingRules,
    };

    const result = await batchTransactionsWithLLM(aiInput);

    return { result };

  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
    return { error: `Failed to get batching strategy: ${errorMessage}` };
  }
}
