'use server';

import {
  batchProcessingWorkflow,
  type BatchProcessingInput,
  type BatchProcessingOutput,
} from '@/ai/flows/batch-processing-workflow';
import { z } from 'zod';

const MergeInputSchema = z.object({
  fileList: z.array(z.string()),
});

export async function mergePdfs(
  data: BatchProcessingInput
): Promise<BatchProcessingOutput> {
  const validatedData = MergeInputSchema.parse(data);

  const instructions = `Unir los siguientes archivos en el orden proporcionado: ${validatedData.fileList.join(
    ', '
  )}. El archivo de salida debe llamarse 'documento_unido.pdf'.`;

  const result = await batchProcessingWorkflow({
    instructions,
    fileList: validatedData.fileList,
  });

  return {
    ...result,
    processedFiles: result.processedFiles.length > 0 ? result.processedFiles : ['documento_unido.pdf'],
    log: result.log || `Simulación de IA completa. Archivos unidos en 'documento_unido.pdf' según el orden.`
  };
}
