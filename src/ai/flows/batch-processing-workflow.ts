'use server';

/**
 * @fileOverview Batch processing workflow AI agent.
 *
 * - batchProcessingWorkflow - A function that handles the batch processing of PDF files.
 * - BatchProcessingInput - The input type for the batchProcessingWorkflow function.
 * - BatchProcessingOutput - The return type for the batchProcessingWorkflow function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BatchProcessingInputSchema = z.object({
  instructions: z
    .string()
    .describe(
      'A detailed instruction set for processing a batch of PDF documents.  The instructions should include the steps to be taken for each file, such as conversion, signing, and compression, along with any specific parameters or conditions for each step.'
    ),
  fileList: z.array(z.string()).describe('An array of file paths for the PDF documents to be processed.'),
});
export type BatchProcessingInput = z.infer<typeof BatchProcessingInputSchema>;

const BatchProcessingOutputSchema = z.object({
  processedFiles: z
    .array(z.string())
    .describe('An array of file paths for the processed PDF documents.'),
  log: z.string().describe('A log of the operations performed during the batch processing.'),
});
export type BatchProcessingOutput = z.infer<typeof BatchProcessingOutputSchema>;

export async function batchProcessingWorkflow(input: BatchProcessingInput): Promise<BatchProcessingOutput> {
  return batchProcessingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'batchProcessingPrompt',
  input: {schema: BatchProcessingInputSchema},
  output: {schema: BatchProcessingOutputSchema},
  prompt: `You are an expert in document management and PDF processing.

You will receive a set of instructions and a list of PDF files.
Your task is to process each file according to the instructions and generate a log of the operations performed.

Instructions: {{{instructions}}}
File List: {{#each fileList}}{{{this}}}\n{{/each}}`,
});

const batchProcessingFlow = ai.defineFlow(
  {
    name: 'batchProcessingFlow',
    inputSchema: BatchProcessingInputSchema,
    outputSchema: BatchProcessingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
