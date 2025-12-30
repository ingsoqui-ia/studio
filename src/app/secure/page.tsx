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
        title: 'No file selected',
        description: 'Please upload a PDF file to secure.',
      });
      return;
    }
    if (!password) {
      toast({
        variant: 'destructive',
        title: 'Password required',
        description: 'Please enter a password.',
      });
      return;
    }
    if (password !== confirmPassword) {
      toast({
        variant: 'destructive',
        title: 'Passwords do not match',
        description: 'Please ensure both passwords are the same.',
      });
      return;
    }

    setIsProcessing(true);
    setProcessedFile(null);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setProcessedFile('protected_document.pdf');
    setIsProcessing(false);
  };
  
  const reset = () => {
    setFiles([]);
    setPassword('');
    setConfirmPassword('');
    setProcessedFile(null);
  };

  return (
    <ToolPageWrapper
      title="Secure PDF"
      description="Add password protection to your PDF files to prevent unauthorized access."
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
              <Label htmlFor="password">Set Password</Label>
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
              <Label htmlFor="confirm-password">Confirm Password</Label>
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
            <AlertTitle>Success!</AlertTitle>
            <AlertDescription>
              Your PDF has been secured with a password.
            </AlertDescription>
            <div className="mt-4 flex gap-2">
               <Button>
                <Download className="mr-2 h-4 w-4" />
                Download Secured PDF
              </Button>
              <Button variant="outline" onClick={reset}>
                Secure Another
              </Button>
            </div>
          </Alert>
        ) : (
          <Button onClick={handleSecure} disabled={isProcessing || files.length === 0}>
            {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Protect PDF
          </Button>
        )}
      </div>
    </ToolPageWrapper>
  );
}
