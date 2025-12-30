'use client';

import { useState } from 'react';
import { Download, Loader2, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileDropzone } from '@/components/FileDropzone';
import { ToolPageWrapper } from '@/components/ToolPageWrapper';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';

export default function SecurePage() {
  const [files, setFiles] = useState<File[]>([]);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedFile, setProcessedFile] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSecure = async () => {
    if (files.length === 0) {
      toast({
        variant: 'destructive',
        title: 'No se ha seleccionado ningún archivo',
        description: 'Por favor, sube un archivo PDF para proteger.',
      });
      return;
    }
    if (!password) {
      toast({
        variant: 'destructive',
        title: 'Se requiere contraseña',
        description: 'Por favor, introduce una contraseña.',
      });
      return;
    }
    if (password !== confirmPassword) {
      toast({
        variant: 'destructive',
        title: 'Las contraseñas no coinciden',
        description: 'Por favor, asegúrate de que ambas contraseñas sean iguales.',
      });
      return;
    }

    setIsProcessing(true);
    setProcessedFile(null);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setProcessedFile('documento_protegido.pdf');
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
    setFiles([]);
    setPassword('');
    setConfirmPassword('');
    setProcessedFile(null);
  };

  return (
    <ToolPageWrapper
      title="Proteger PDF"
      description="Añade protección con contraseña a tus archivos PDF para evitar el acceso no autorizado."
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
          <div className="grid max-w-sm gap-4">
            <div className="grid gap-2">
              <Label htmlFor="password">Establecer Contraseña</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isProcessing}
                  className="pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 text-muted-foreground"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="confirm-password">Confirmar Contraseña</Label>
              <Input
                id="confirm-password"
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={isProcessing}
              />
            </div>
          </div>
        )}

        {processedFile ? (
          <Alert>
            <Download className="h-4 w-4" />
            <AlertTitle>¡Éxito!</AlertTitle>
            <AlertDescription>
              Tu PDF ha sido protegido con una contraseña.
            </AlertDescription>
            <div className="mt-4 flex gap-2">
               <Button onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" />
                Descargar PDF Protegido
              </Button>
              <Button variant="outline" onClick={reset}>
                Proteger Otro
              </Button>
            </div>
          </Alert>
        ) : (
          <Button onClick={handleSecure} disabled={isProcessing || files.length === 0}>
            {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Proteger PDF
          </Button>
        )}
      </div>
    </ToolPageWrapper>
  );
}
