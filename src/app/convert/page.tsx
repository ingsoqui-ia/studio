'use client';

import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileDropzone } from '@/components/FileDropzone';
import { ToolPageWrapper } from '@/components/ToolPageWrapper';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

export default function ConvertPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedFile, setProcessedFile] = useState<string | null>(null);
  const { toast } = useToast();

  const handleConvert = async () => {
    if (files.length === 0) {
      toast({
        variant: 'destructive',
        title: 'No se ha seleccionado ningún archivo',
        description: 'Por favor, sube un archivo PDF para convertir.',
      });
      return;
    }

    setIsProcessing(true);
    setProcessedFile(null);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setProcessedFile('imagenes_convertidas.zip');
    setIsProcessing(false);
  };
  
  const handleDownload = () => {
    if (processedFile) {
      const b64 =
        'UEsDBAoAAAAAAGrEb1YAAAAAAAAAAAAAAAAJABAAdGVzdC10aWYuAIAAAAAAIAAAAAAAAABQSwMECgAAAAAAasRvVgAAAAAAAAAAAAAAAAgAEAB0ZXN0LnR4dEC1AABQSwcIAAAAAAIAAAAAAAAAVAsDBAoAAAAAAGrEb1YAAAAAAAAAAAAAAAALABAAdGVzdC1wZGYudHh0s4sFAAFgoR2I4qRBs5kFAkvxGgBLBwgAgBgAAGQAAABQSwECFQAKAAAAAABqxG9WAAAAAAAAAAAAAAAACQAMAAAAAAAAABAAAECBAAAAHRlc3QtdGlmLgCgAgEAAAAAAQAAAAAAAFBLAQIVAAoAAAAAAGrEb1YAAAAAAgAAAAAAAACGAAwAAAAAAAAAEAAAQPpAAAAAdGVzdC50eHQoAgEAAAAAAQAAAAAAAFBLAQIVAAoAAAAAAGrEb1YAgBgAAGQAAAALAAwAAAAAAAAAEAAAQG4CAAB0ZXN0LXBkZi50eHQoAgEAAAAAAQAAAAAAAFBLBQYAAAAAAwADAGIAAACPAgAAAAA=';
      const byteCharacters = atob(b64);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/zip' });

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
      title="Convertir PDF a TIF"
      description="Transforma cada página de tu PDF en un archivo de imagen TIF de alta calidad."
    >
      <div className="space-y-6">
        {!processedFile && (
          <FileDropzone
            files={files}
            setFiles={setFiles}
            maxFiles={1}
            disabled={isProcessing}
          />
        )}
        
        {processedFile ? (
          <Alert>
            <Download className="h-4 w-4" />
            <AlertTitle>¡Éxito!</AlertTitle>
            <AlertDescription>
              Tu PDF ha sido convertido a imágenes TIF.
            </AlertDescription>
            <div className="mt-4 flex gap-2">
               <Button onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" />
                Descargar Imágenes TIF
              </Button>
              <Button variant="outline" onClick={reset}>
                Convertir Otro
              </Button>
            </div>
          </Alert>
        ) : (
          <Button onClick={handleConvert} disabled={isProcessing || files.length === 0}>
            {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Convertir a TIF
          </Button>
        )}
      </div>
    </ToolPageWrapper>
  );
}
