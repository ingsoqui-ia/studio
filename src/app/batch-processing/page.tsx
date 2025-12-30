'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { FileDropzone } from '@/components/FileDropzone';
import { ToolPageWrapper } from '@/components/ToolPageWrapper';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { processBatch } from './actions';
import type { BatchProcessingOutput } from '@/ai/flows/batch-processing-workflow';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Download, FileCheck2, Clipboard } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

const formSchema = z.object({
  instructions: z.string().min(10, {
    message: 'Instructions must be at least 10 characters long.',
  }),
  fileList: z
    .array(z.string())
    .min(1, { message: 'Please upload at least one PDF file.' }),
});

type FormData = z.infer<typeof formSchema>;

export default function BatchProcessingPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [result, setResult] = useState<BatchProcessingOutput | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      instructions: '',
      fileList: [],
    },
  });

  const handleSetFiles = (newFiles: File[]) => {
    setFiles(newFiles);
    form.setValue(
      'fileList',
      newFiles.map((f) => f.name)
    );
    if (newFiles.length > 0) {
      form.clearErrors('fileList');
    }
  };

  const onSubmit = async (data: FormData) => {
    setIsProcessing(true);
    setResult(null);
    try {
      const res = await processBatch(data);
      setResult(res);
      toast({
        title: 'Batch process completed!',
        description: 'Check the results below.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description:
          error instanceof Error ? error.message : 'Please try again later.',
      });
    } finally {
      setIsProcessing(false);
    }
  };
  
  const copyLog = () => {
    if (result?.log) {
        navigator.clipboard.writeText(result.log);
        toast({ title: 'Log copied to clipboard!' });
    }
  }

  return (
    <ToolPageWrapper
      title="Batch Processing"
      description="Automate your document workflows by providing instructions to process multiple files at once."
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="space-y-6">
            <FormField
              control={form.control}
              name="fileList"
              render={() => (
                <FormItem>
                  <FormLabel>1. Upload Documents</FormLabel>
                  <FormControl>
                    <FileDropzone
                      files={files}
                      setFiles={handleSetFiles}
                      disabled={isProcessing}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="instructions"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>2. Provide Instructions</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'For all uploaded files, convert them to TIF, then sign them in the bottom right corner.'"
                      className="min-h-[120px] resize-y"
                      {...field}
                      disabled={isProcessing}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <Button type="submit" disabled={isProcessing}>
            {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Start Batch Process
          </Button>
        </form>
      </Form>

      {result && (
        <Alert>
          <FileCheck2 className="h-4 w-4" />
          <AlertTitle>Processing Complete</AlertTitle>
          <AlertDescription>
            Your batch processing workflow has finished successfully.
          </AlertDescription>
          <div className="mt-4 space-y-4">
            <div>
              <h4 className="font-semibold">Processed Files:</h4>
              <ul className="list-inside list-disc text-sm text-muted-foreground">
                {result.processedFiles.map((file, index) => (
                  <li key={index}>{file}</li>
                ))}
              </ul>
            </div>
            <div>
                <div className="flex justify-between items-center mb-1">
                    <h4 className="font-semibold">Processing Log:</h4>
                    <Button variant="ghost" size="sm" onClick={copyLog}>
                        <Clipboard className="mr-2 h-4 w-4" />
                        Copy
                    </Button>
                </div>
              <ScrollArea className="h-40 w-full rounded-md border bg-secondary/50 p-3">
                <pre className="text-sm text-muted-foreground whitespace-pre-wrap break-all">
                  {result.log}
                </pre>
              </ScrollArea>
            </div>
            <Button>
              <Download className="mr-2 h-4 w-4" />
              Download All Processed Files
            </Button>
          </div>
        </Alert>
      )}
    </ToolPageWrapper>
  );
}
