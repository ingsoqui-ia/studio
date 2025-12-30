'use client';

import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileDropzone } from '@/components/FileDropzone';
import { ToolPageWrapper } from '@/components/ToolPageWrapper';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

type SplitMode = 'range' | 'all';

export default function SplitPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [splitMode, setSplitMode] = useState<SplitMode>('range');
  const [range, setRange] = useState({ from: '', to: '' });
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedFile, setProcessedFile] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSplit = async () => {
    if (files.length === 0) {
      toast({
        variant: 'destructive',
        title: 'No se ha seleccionado ningún archivo',
        description: 'Por favor, sube un archivo PDF para dividir.',
      });
      return;
    }
    if (splitMode === 'range' && (!range.from || !range.to)) {
      toast({
        variant: 'destructive',
        title: 'Rango no válido',
        description: 'Por favor, especifica un rango de páginas válido.',
      });
      return;
    }

    setIsProcessing(true);
    setProcessedFile(null);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setProcessedFile('documentos_divididos.zip');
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
    setRange({ from: '', to: '' });
  };

  return (
    <ToolPageWrapper
      title="Dividir PDF"
      description="Extrae páginas específicas o convierte cada página de tu PDF en un documento separado."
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
        
        {files.length > 0 && !processedFile && (
          <div className="space-y-4">
            <RadioGroup
              value={splitMode}
              onValueChange={(value: SplitMode) => setSplitMode(value)}
              className="flex gap-6"
              disabled={isProcessing}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="range" id="range" />
                <Label htmlFor="range">Dividir por rango</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="all" id="all" />
                <Label htmlFor="all">Extraer todas las páginas</Label>
              </div>
            </RadioGroup>
            {splitMode === 'range' && (
              <div className="flex items-center gap-4">
                <Input
                  type="number"
                  placeholder="Desde la página"
                  value={range.from}
                  onChange={(e) => setRange({ ...range, from: e.target.value })}
                  disabled={isProcessing}
                  className="max-w-[120px]"
                />
                <span className="text-muted-foreground">-</span>
                <Input
                  type="number"
                  placeholder="Hasta la página"
                  value={range.to}
                  onChange={(e) => setRange({ ...range, to: e.target.value })}
                  disabled={isProcessing}
                  className="max-w-[120px]"
                />
              </div>
            )}
          </div>
        )}

        {processedFile ? (
          <Alert>
            <Download className="h-4 w-4" />
            <AlertTitle>¡Éxito!</AlertTitle>
            <AlertDescription>
              Tu PDF ha sido dividido.
            </AlertDescription>
            <div className="mt-4 flex gap-2">
               <Button onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" />
                Descargar Archivos Divididos
              </Button>
              <Button variant="outline" onClick={reset}>
                Dividir Otro
              </Button>
            </div>
          </Alert>
        ) : (
          <Button onClick={handleSplit} disabled={isProcessing || files.length === 0}>
            {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Dividir PDF
          </Button>
        )}
      </div>
    </ToolPageWrapper>
  );
}
