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
        title: 'Missing files',
        description: 'Please upload both a PDF and a signature image.',
      });
      return;
    }

    setIsProcessing(true);
    setProcessedFile(null);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setProcessedFile('signed_document.pdf');
    setIsProcessing(false);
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
      title="Sign PDF"
      description="Easily add your signature to any PDF document. Upload your file, then upload and place your signature."
    >
      <div className="space-y-6">
        {processedFile ? (
          <Alert>
            <Download className="h-4 w-4" />
            <AlertTitle>Success!</AlertTitle>
            <AlertDescription>Your document has been signed.</AlertDescription>
            <div className="mt-4 flex gap-2">
              <Button>
                <Download className="mr-2 h-4 w-4" />
                Download Signed PDF
              </Button>
              <Button variant="outline" onClick={reset}>
                Sign Another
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
                    Step 1: Upload PDF
                  </CardTitle>
                  <CardDescription>Select the document you want to sign.</CardDescription>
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
                    Step 2: Upload Signature
                  </CardTitle>
                  <CardDescription>
                    Upload an image of your signature (.png recommended).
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
                  <CardTitle>Step 3: Position Signature</CardTitle>
                  <CardDescription>
                    A preview of your signature placed on the document.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative h-[500px] w-full rounded-md border bg-gray-200">
                    <Image
                      src="https://picsum.photos/seed/pdfdoc/800/1100"
                      alt="PDF Preview"
                      layout="fill"
                      objectFit="contain"
                      data-ai-hint="document page"
                    />
                    {getSignatureUrl() && (
                      <div className="absolute bottom-10 right-10">
                        <Image
                          src={getSignatureUrl()!}
                          alt="Signature Preview"
                          width={150}
                          height={75}
                          objectFit="contain"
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
              Apply Signature & Download
            </Button>
          </>
        )}
      </div>
    </ToolPageWrapper>
  );
}
