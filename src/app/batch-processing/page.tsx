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
    message: 'Las instrucciones deben tener al menos 10 caracteres.',
  }),
  fileList: z
    .array(z.string())
    .min(1, { message: 'Por favor, sube al menos un archivo PDF.' }),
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
        title: '¡Proceso por lotes completado!',
        description: 'Revisa los resultados a continuación.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Ocurrió un error',
        description:
          error instanceof Error ? error.message : 'Por favor, inténtalo de nuevo más tarde.',
      });
    } finally {
      setIsProcessing(false);
    }
  };
  
  const copyLog = () => {
    if (result?.log) {
        navigator.clipboard.writeText(result.log);
        toast({ title: '¡Registro copiado al portapapeles!' });
    }
  };

  const handleDownload = () => {
    if (result) {
      const blob = new Blob(['Este es un archivo ZIP de demostración con archivos procesados.'], { type: 'application/zip' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'procesados.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({ title: 'Descargando archivos...', description: 'procesados.zip' });
    }
  };

  return (
    <ToolPageWrapper
      title="Procesamiento por Lotes"
      description="Automatiza tus flujos de trabajo de documentos proporcionando instrucciones para procesar múltiples archivos a la vez."
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="space-y-6">
            <FormField
              control={form.control}
              name="fileList"
              render={() => (
                <FormItem>
                  <FormLabel>1. Sube tus Documentos</FormLabel>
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
                  <FormLabel>2. Proporciona Instrucciones</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Ej: 'Para todos los archivos subidos, convertirlos a TIF, luego firmarlos en la esquina inferior derecha.'"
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
            Iniciar Proceso por Lotes
          </Button>
        </form>
      </Form>

      {result && (
        <Alert>
          <FileCheck2 className="h-4 w-4" />
          <AlertTitle>Procesamiento Completo</AlertTitle>
          <AlertDescription>
            Tu flujo de trabajo de procesamiento por lotes ha finalizado con éxito.
          </AlertDescription>
          <div className="mt-4 space-y-4">
            <div>
              <h4 className="font-semibold">Archivos Procesados:</h4>
              <ul className="list-inside list-disc text-sm text-muted-foreground">
                {result.processedFiles.map((file, index) => (
                  <li key={index}>{file}</li>
                ))}
              </ul>
            </div>
            <div>
                <div className="flex justify-between items-center mb-1">
                    <h4 className="font-semibold">Registro de Procesamiento:</h4>
                    <Button variant="ghost" size="sm" onClick={copyLog}>
                        <Clipboard className="mr-2 h-4 w-4" />
                        Copiar
                    </Button>
                </div>
              <ScrollArea className="h-40 w-full rounded-md border bg-secondary/50 p-3">
                <pre className="text-sm text-muted-foreground whitespace-pre-wrap break-all">
                  {result.log}
                </pre>
              </ScrollArea>
            </div>
            <Button onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4" />
              Descargar Todos los Archivos Procesados
            </Button>
          </div>
        </Alert>
      )}
    </ToolPageWrapper>
  );
}
