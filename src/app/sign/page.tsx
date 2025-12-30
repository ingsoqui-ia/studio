'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { FileDropzone } from '@/components/FileDropzone';
import { ToolPageWrapper } from '@/components/ToolPageWrapper';
import {
  File as FileIcon,
  Signature,
  Download,
  Loader2,
} from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Image from 'next/image';

type Step = 'upload_pdf' | 'upload_signature' | 'position_signature';

export default function SignPage() {
  const [pdfFile, setPdfFile] = useState<File[]>([]);
  const [signatureFile, setSignatureFile] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedFile, setProcessedFile] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSign = async () => {
    if (pdfFile.length === 0 || signatureFile.length === 0) {
      toast({
        variant: 'destructive',
        title: 'Faltan archivos',
        description: 'Por favor, sube tanto un PDF como una imagen de firma.',
      });
      return;
    }

    setIsProcessing(true);
    setProcessedFile(null);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setProcessedFile('documento_firmado.pdf');
    setIsProcessing(false);
  };
  
  const handleDownload = () => {
    if (processedFile) {
      const blob = new Blob(['Este es un PDF firmado de demostración.'], { type: 'application/pdf' });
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
    setPdfFile([]);
    setSignatureFile([]);
    setProcessedFile(null);
  };
  
  const getSignatureUrl = () => {
    if (signatureFile.length > 0) {
      return URL.createObjectURL(signatureFile[0]);
    }
    return null;
  }

  return (
    <ToolPageWrapper
      title="Firmar PDF"
      description="Añade fácilmente tu firma a cualquier documento PDF. Sube tu archivo, luego sube y coloca tu firma."
    >
      <div className="space-y-6">
        {processedFile ? (
          <Alert>
            <Download className="h-4 w-4" />
            <AlertTitle>¡Éxito!</AlertTitle>
            <AlertDescription>Tu documento ha sido firmado.</AlertDescription>
            <div className="mt-4 flex gap-2">
              <Button onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" />
                Descargar PDF Firmado
              </Button>
              <Button variant="outline" onClick={reset}>
                Firmar Otro
              </Button>
            </div>
          </Alert>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileIcon className="h-5 w-5 text-primary" />
                    Paso 1: Subir PDF
                  </CardTitle>
                  <CardDescription>Selecciona el documento que quieres firmar.</CardDescription>
                </CardHeader>
                <CardContent>
                  <FileDropzone
                    files={pdfFile}
                    setFiles={setPdfFile}
                    maxFiles={1}
                    disabled={isProcessing}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Signature className="h-5 w-5 text-primary" />
                    Paso 2: Subir Firma
                  </CardTitle>
                  <CardDescription>
                    Sube una imagen de tu firma (.png recomendado).
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <FileDropzone
                    files={signatureFile}
                    setFiles={setSignatureFile}
                    accept={{ 'image/*': ['.png', '.jpg', '.jpeg'] }}
                    maxFiles={1}
                    disabled={isProcessing}
                  />
                </CardContent>
              </Card>
            </div>

            {pdfFile.length > 0 && signatureFile.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Paso 3: Posicionar Firma</CardTitle>
                  <CardDescription>
                    Una vista previa de tu firma colocada en el documento.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative h-[500px] w-full rounded-md border bg-gray-200">
                    <Image
                      src="https://picsum.photos/seed/pdfdoc/800/1100"
                      alt="Vista previa del PDF"
                      fill
                      style={{objectFit: 'contain'}}
                      data-ai-hint="página de documento"
                    />
                    {getSignatureUrl() && (
                      <div className="absolute bottom-10 right-10">
                        <Image
                          src={getSignatureUrl()!}
                          alt="Vista previa de la firma"
                          width={150}
                          height={75}
                          style={{objectFit: 'contain'}}
                        />
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            <Button
              onClick={handleSign}
              disabled={isProcessing || pdfFile.length === 0 || signatureFile.length === 0}
            >
              {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Aplicar Firma y Descargar
            </Button>
          </>
        )}
      </div>
    </ToolPageWrapper>
  );
}
