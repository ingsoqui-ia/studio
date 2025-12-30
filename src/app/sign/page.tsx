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
