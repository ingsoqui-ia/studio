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

  // In a real application, you would handle file uploads to a storage bucket
  // and pass the file paths to the workflow. Here, we pass the file names as placeholders.
  const result = await batchProcessingWorkflow(validatedData);

  // Simulate file processing for demonstration
  const processedFiles = validatedData.fileList.map(
    (fileName) => `processed_${fileName}`
  );

  return {
    ...result,
    processedFiles: result.processedFiles.length > 0 ? result.processedFiles : processedFiles,
    log: result.log || 'AI simulation complete. Processed files generated based on instructions.'
  };
}
