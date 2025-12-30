'use server';

import {
  batchProcessingWorkflow,
  type BatchProcessingInput,
  type BatchProcessingOutput,
} from '@/ai/flows/batch-processing-workflow';
import { z } from 'zod';

const BatchProcessingInputSchema = z.object({
  instructions: z.string(),
  fileList: z.array(z.string()),
});

export async function processBatch(
  data: BatchProcessingInput
): Promise<BatchProcessingOutput> {
  const validatedData = BatchProcessingInputSchema.parse(data);

  // En una aplicación real, manejarías las subidas de archivos a un bucket de almacenamiento
  // y pasarías las rutas de los archivos al flujo de trabajo. Aquí, pasamos los nombres de los archivos como placeholders.
  const result = await batchProcessingWorkflow(validatedData);

  // Simula el procesamiento de archivos para la demostración
  const processedFiles = validatedData.fileList.map(
    (fileName) => `procesado_${fileName}`
  );

  return {
    ...result,
    processedFiles: result.processedFiles.length > 0 ? result.processedFiles : processedFiles,
    log: result.log || 'Simulación de IA completa. Archivos procesados generados según las instrucciones.'
  };
}
