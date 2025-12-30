'use client';

import { useState } from 'react';
import { ArrowDown, ArrowUp, Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileDropzone } from '@/components/FileDropzone';
import { ToolPageWrapper } from '@/components/ToolPageWrapper';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

export default function MergePage() {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedFile, setProcessedFile] = useState<string | null>(null);
  const { toast } = useToast();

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
    setProcessedFile(null);
    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setProcessedFile('documento_unido.pdf');
    setIsProcessing(false);
  };
  
  const handleDownload = () => {
    if (processedFile) {
      // En una aplicación real, este sería un enlace a un archivo real.
      // Para esta demostración, creamos un archivo ficticio para descargar.
      const blob = new Blob(['Este es un PDF unido de demostración.'], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = processedFile;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({ title: 'Descargando archivo...', description: processedFile });
    }
  };

  const reset = () => {
    setFiles([]);
    setProcessedFile(null);
  };

  return (
    <ToolPageWrapper
      title="Unir PDFs"
      description="Combina múltiples PDFs en un solo documento organizado. Sube tus archivos y ordénalos en el orden deseado."
    >
      <div className="space-y-6">
        {!processedFile && (
          <FileDropzone files={files} setFiles={setFiles} disabled={isProcessing} />
        )}

        {files.length > 1 && !processedFile && (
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
        
        {processedFile ? (
          <Alert>
            <Download className="h-4 w-4" />
            <AlertTitle>¡Éxito!</AlertTitle>
            <AlertDescription>
              Tus PDFs han sido unidos.
            </AlertDescription>
            <div className="mt-4 flex gap-2">
               <Button onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" />
                Descargar PDF Unido
              </Button>
              <Button variant="outline" onClick={reset}>
                Unir Más
              </Button>
            </div>
          </Alert>
        ) : (
          <Button onClick={handleMerge} disabled={isProcessing || files.length < 2}>
            {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Unir PDFs
          </Button>
        )}
      </div>
    </ToolPageWrapper>
  );
}
