'use server';

/**
 * @fileOverview Flujo de trabajo de IA para procesamiento por lotes.
 *
 * - batchProcessingWorkflow - Una función que maneja el procesamiento por lotes de archivos PDF.
 * - BatchProcessingInput - El tipo de entrada para la función batchProcessingWorkflow.
 * - BatchProcessingOutput - El tipo de retorno para la función batchProcessingWorkflow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BatchProcessingInputSchema = z.object({
  instructions: z
    .string()
    .describe(
      'Un conjunto detallado de instrucciones para procesar un lote de documentos PDF. Las instrucciones deben incluir los pasos a seguir para cada archivo, como conversión, firma y compresión, junto con cualquier parámetro o condición específica para cada paso.'
    ),
  fileList: z.array(z.string()).describe('Un array de rutas de archivo para los documentos PDF a procesar.'),
});
export type BatchProcessingInput = z.infer<typeof BatchProcessingInputSchema>;

const BatchProcessingOutputSchema = z.object({
  processedFiles: z
    .array(z.string())
    .describe('Un array de rutas de archivo para los documentos PDF procesados.'),
  log: z.string().describe('Un registro de las operaciones realizadas durante el procesamiento por lotes.'),
});
export type BatchProcessingOutput = z.infer<typeof BatchProcessingOutputSchema>;

export async function batchProcessingWorkflow(input: BatchProcessingInput): Promise<BatchProcessingOutput> {
  return batchProcessingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'batchProcessingPrompt',
  input: {schema: BatchProcessingInputSchema},
  output: {schema: BatchProcessingOutputSchema},
  prompt: `Eres un experto en gestión de documentos y procesamiento de PDF.

Recibirás un conjunto de instrucciones y una lista de archivos PDF.
Tu tarea es procesar cada archivo de acuerdo con las instrucciones y generar un registro de las operaciones realizadas.

Instrucciones: {{{instructions}}}
Lista de Archivos: {{#each fileList}}{{{this}}}\n{{/each}}`,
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
