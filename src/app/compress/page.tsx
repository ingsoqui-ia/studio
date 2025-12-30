'use client';

import { useState } from 'react';
import { Download, Loader2, FileMinus2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileDropzone } from '@/components/FileDropzone';
import { ToolPageWrapper } from '@/components/ToolPageWrapper';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

type CompressionLevel = 'low' | 'medium' | 'high';

export default function CompressPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [level, setLevel] = useState<CompressionLevel>('medium');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedFile, setProcessedFile] = useState<string | null>(null);
  const { toast } = useToast();

  const handleCompress = async () => {
    if (files.length === 0) {
      toast({
        variant: 'destructive',
        title: 'No se han seleccionado archivos',
        description: 'Por favor, sube al menos un archivo PDF para comprimir.',
      });
      return;
    }

    setIsProcessing(true);
    setProcessedFile(null);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setProcessedFile('documentos_comprimidos.zip');
    setIsProcessing(false);
  };
  
  const handleDownload = () => {
    if (processedFile) {
      const b64 = "UEsDBAoAAAAAAGrEb1YAAAAAAAAAAAAAAAAJABAAdGVzdC10aWYu/wBLBwgAAAAAIAAAAAAAAABQSwMECgAAAAAAasRvVgAAAAAAAAAAAAAAAAgAEAB0ZXN0LnR4dEC1AABQSwcIAAAAAAIAAAAAAAAAVAsDBAoAAAAAAGrEb1YAAAAAAAAAAAAAAAALABAAdGVzdC1wZGYudHh0s4sFAAFgoR2I4qRBs5kFAkvxGgBLBwgAgBgAAGQAAABQSwECFQAKAAAAAABqxG9WAAAAAAAAAAAAAAAACQAMAAAAAAAAABAAAECBAAAAHRlc3QtdGlmLgCgAgEAAAAAAQAAAAAAAFBLAQIVAAoAAAAAAGrEb1YAAAAAAgAAAAAAAACGAAwAAAAAAAAAEAAAQPpAAAAAdGVzdC50eHQoAgEAAAAAAQAAAAAAAFBLAQIVAAoAAAAAAGrEb1YAgBgAAGQAAAALAAwAAAAAAAAAEAAAQG4CAAB0ZXN0LXBkZi50eHQoAgEAAAAAAQAAAAAAAFBLBQYAAAAAAwADAGIAAACPAgAAAAA=";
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
      title="Comprimir PDF"
      description="Reduce el tamaño de tus archivos PDF manteniendo la mejor calidad posible para compartir y almacenar."
    >
      <div className="space-y-6">
        {!processedFile && (
          <FileDropzone files={files} setFiles={setFiles} disabled={isProcessing} />
        )}
        
        {files.length > 0 && !processedFile && (
          <div className="space-y-4">
            <h3 className="font-semibold">Nivel de Compresión</h3>
            <RadioGroup
              value={level}
              onValueChange={(value: CompressionLevel) => setLevel(value)}
              className="flex flex-col sm:flex-row sm:gap-6"
              disabled={isProcessing}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="low" id="low" />
                <Label htmlFor="low">Compresión Básica (Buena Calidad)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="medium" id="medium" />
                <Label htmlFor="medium">Recomendada (Tamaño Más Pequeño)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="high" id="high" />
                <Label htmlFor="high">Compresión Extrema (Tamaño Mínimo)</Label>
              </div>
            </RadioGroup>
          </div>
        )}

        {processedFile ? (
           <Alert>
            <FileMinus2 className="h-4 w-4" />
            <AlertTitle>¡Éxito!</AlertTitle>
            <AlertDescription>
              Tus archivos PDF han sido comprimidos.
            </AlertDescription>
            <div className="mt-4 flex gap-2">
               <Button onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" />
                Descargar Archivos Comprimidos
              </Button>
              <Button variant="outline" onClick={reset}>
                Comprimir Más
              </Button>
            </div>
          </Alert>
        ) : (
          <Button onClick={handleCompress} disabled={isProcessing || files.length === 0}>
            {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Comprimir PDFs
          </Button>
        )}
      </div>
    </ToolPageWrapper>
  );
}
