'use client';

import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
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
        title: 'No files selected',
        description: 'Please upload at least one PDF file to compress.',
      });
      return;
    }

    setIsProcessing(true);
    setProcessedFile(null);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setProcessedFile('compressed_documents.zip');
    setIsProcessing(false);
  };
  
  const reset = () => {
    setFiles([]);
    setProcessedFile(null);
  };

  return (
    <ToolPageWrapper
      title="Compress PDF"
      description="Reduce the size of your PDF files while maintaining the best possible quality for sharing and storage."
    >
      <div className="space-y-6">
        {!processedFile && (
          <FileDropzone files={files} setFiles={setFiles} disabled={isProcessing} />
        )}
        
        {files.length > 0 && !processedFile && (
          <div className="space-y-4">
            <h3 className="font-semibold">Compression Level</h3>
            <RadioGroup
              value={level}
              onValueChange={(value: CompressionLevel) => setLevel(value)}
              className="flex flex-col sm:flex-row sm:gap-6"
              disabled={isProcessing}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="low" id="low" />
                <Label htmlFor="low">Basic Compression (Good Quality)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="medium" id="medium" />
                <Label htmlFor="medium">Recommended (Smaller Size)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="high" id="high" />
                <Label htmlFor="high">Extreme Compression (Smallest Size)</Label>
              </div>
            </RadioGroup>
          </div>
        )}

        {processedFile ? (
           <Alert>
            <Download className="h-4 w-4" />
            <AlertTitle>Success!</AlertTitle>
            <AlertDescription>
              Your PDFs have been compressed.
            </AlertDescription>
            <div className="mt-4 flex gap-2">
               <Button>
                <Download className="mr-2 h-4 w-4" />
                Download Compressed Files
              </Button>
              <Button variant="outline" onClick={reset}>
                Compress More
              </Button>
            </div>
          </Alert>
        ) : (
          <Button onClick={handleCompress} disabled={isProcessing || files.length === 0}>
            {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Compress PDFs
          </Button>
        )}
      </div>
    </ToolPageWrapper>
  );
}
