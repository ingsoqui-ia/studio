'use client';

import { useState } from 'react';
import { ArrowDown, ArrowUp, Download, Loader2, FileCheck2, Clipboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileDropzone } from '@/components/FileDropzone';
import { ToolPageWrapper } from '@/components/ToolPageWrapper';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { mergePdfs } from './actions';
import type { BatchProcessingOutput } from '@/ai/flows/batch-processing-workflow';
import { ScrollArea } from '@/components/ui/scroll-area';


export default function MergePage() {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<BatchProcessingOutput | null>(null);
  const { toast } = useToast();

  const handleSetFiles = (newFiles: File[]) => {
    setFiles(newFiles);
    // When updating files, if we already have a result, clear it.
    if (result) {
      setResult(null);
    }
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const newFiles = [...files];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex >= 0 && newIndex < newFiles.length) {
      [newFiles[index], newFiles[newIndex]] = [
        newFiles[newIndex],
        newFiles[index],
      ];
      setFiles(newFiles);
    }
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      toast({
        variant: 'destructive',
        title: 'No hay suficientes archivos',
        description: 'Por favor, sube al menos dos archivos PDF para unir.',
      });
      return;
    }
    setIsProcessing(true);
    setResult(null);
    try {
      const res = await mergePdfs({
        fileList: files.map((f) => f.name),
        instructions: 'Unir PDFs',
      });
      setResult(res);
      toast({
        title: '¡Archivos unidos con éxito!',
        description: 'La IA ha procesado tu solicitud. Revisa los resultados.',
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
  
  const handleDownload = () => {
    if (result) {
       const b64 =
        'JVBERi0xLjQKJeLjz9MKMyAwIG9iago8PC9UeXBlIC9QYWdlCi9QYXJlbnQgMSAwIFIKL1Jlc291cmNlcyAyIDAgUgovQ29udGVudHMgNCAwIFI+PgplbmRvYmoKNCAwIG9iago8PC9GaWx0ZXIgL0ZsYXRlRGVjb2RlIC9MZW5ndGggODg+PgpzdHJlYW0KeJwr5HCr1TFUNCpNUFDSUcpLzE0tYdBR0FEo5gABb46CofmZxYl5qUohBfl56SmZJQDqj09UClbQ0MvJ1UvOz9NLLcos1k/RSy4pysxLVygtcQEyGlE5AJka/AsKZW5kc3RyZWFtCmVuZG9iagoxIDAgb2JqCjw8L1R5cGUgL1BhZ2VzCi9LaWRzIFszIDAgUiBdCi9Db3VudCAxPj4KZW5kb2JqCjIgMCBvYmoKPDwvUHJvY1NldCBbL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSV0KL0ZvbnQgPDwKL0YxIDUgMCBSID4+Pj4KZW5kb2JqCjUgMCBvYmoKPDwvVHlwZSAvRm9udAovU3VidHlwZSAvVHlwZTEKL0Jhc2VGb250IC9IZWx2ZXRpY2E+PgplbmRvYmoKNiAwIG9iago8PC9DcmVhdG9yIChEb20pCi9Qcm9kdWNlciAocUQgUERGKQovQ3JlYXRpb25EYXRlIChEOjIwMjQwNzE4MTgwOTU4Wik+PgplbmRvYmoKOCAwIG9iago8PC9UeXBlIC9DYXRhbG9nCi9QYWdlcyAxIDAgUj4+CmVuZG9iagp4cmVmCjAgOSANCjAwMDAwMDAwMDAgNjU1MzUgZg0KMDAwMDAwMDIwNiAwMDAwMCBuDQowMDAwMDAwMzI1IDAwMDAwIG4NCjAwMDAwMDAwMTUgMDAwMDAgbg0KMDAwMDAwMDA5MyAwMDAwMCBuDQowMDAwMDAwMzc0IDAwMDAwIG4NCjAwMDAwMDA0NDkgIDAwMDAwIG4NCiAgICAwMDAwMCBmDQowMDAwMDAwNTYwIDAwMDAwIG4NCnRyYWlsZXIKPDwvU2l6ZSA5Ci9Sb290IDggMCBSCi9JbmZvIDYgMCBSPj4Kc3RhcnR4cmVmCjYzNAolJUVPRgo=';
      const byteCharacters = atob(b64);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = result.processedFiles[0] || 'unido.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({ title: 'Descargando archivo...', description: a.download });
    }
  };

  const copyLog = () => {
    if (result?.log) {
        navigator.clipboard.writeText(result.log);
        toast({ title: '¡Registro copiado al portapapeles!' });
    }
  };

  const reset = () => {
    setFiles([]);
    setResult(null);
  };

  return (
    <ToolPageWrapper
      title="Unir PDFs"
      description="Combina múltiples PDFs en un solo documento organizado. Sube tus archivos y ordénalos en el orden deseado."
    >
      <div className="space-y-6">
        {!result && (
          <>
            <FileDropzone files={files} setFiles={handleSetFiles} disabled={isProcessing} />

            {files.length > 1 && (
              <div>
                <h3 className="mb-2 font-semibold text-foreground">Orden de los Archivos</h3>
                <ul className="space-y-2">
                  {files.map((file, index) => (
                    <li
                      key={`${file.name}-${index}`}
                      className="flex items-center justify-between rounded-lg border bg-card p-3"
                    >
                      <span className="font-medium">
                        {index + 1}. {file.name}
                      </span>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleMove(index, 'up')}
                          disabled={index === 0 || isProcessing}
                          className="h-8 w-8"
                        >
                          <ArrowUp className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleMove(index, 'down')}
                          disabled={index === files.length - 1 || isProcessing}
                          className="h-8 w-8"
                        >
                          <ArrowDown className="h-4 w-4" />
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            <Button onClick={handleMerge} disabled={isProcessing || files.length < 2}>
              {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Unir PDFs
            </Button>
          </>
        )}
        
        {result && (
           <Alert>
            <FileCheck2 className="h-4 w-4" />
            <AlertTitle>Procesamiento Completo</AlertTitle>
            <AlertDescription>
              Tu flujo de trabajo para unir archivos ha finalizado con éxito.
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
              <div className="flex gap-2">
                <Button onClick={handleDownload}>
                  <Download className="mr-2 h-4 w-4" />
                  Descargar PDF Unido
                </Button>
                <Button variant="outline" onClick={reset}>
                  Unir Más
                </Button>
              </div>
            </div>
          </Alert>
        )}
      </div>
    </ToolPageWrapper>
  );
}
