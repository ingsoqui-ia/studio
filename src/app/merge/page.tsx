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
        title: 'Not enough files',
        description: 'Please upload at least two PDF files to merge.',
      });
      return;
    }
    setIsProcessing(true);
    setProcessedFile(null);
    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setProcessedFile('merged_document.pdf');
    setIsProcessing(false);
  };

  const reset = () => {
    setFiles([]);
    setProcessedFile(null);
  };

  return (
    <ToolPageWrapper
      title="Merge PDFs"
      description="Combine multiple PDFs into a single, organized document. Upload your files and arrange them in the desired order."
    >
      <div className="space-y-6">
        {!processedFile && (
          <FileDropzone files={files} setFiles={setFiles} disabled={isProcessing} />
        )}

        {files.length > 1 && !processedFile && (
          <div>
            <h3 className="mb-2 font-semibold text-foreground">File Order</h3>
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
            <AlertTitle>Success!</AlertTitle>
            <AlertDescription>
              Your PDFs have been merged.
            </AlertDescription>
            <div className="mt-4 flex gap-2">
               <Button>
                <Download className="mr-2 h-4 w-4" />
                Download Merged PDF
              </Button>
              <Button variant="outline" onClick={reset}>
                Merge More
              </Button>
            </div>
          </Alert>
        ) : (
          <Button onClick={handleMerge} disabled={isProcessing || files.length < 2}>
            {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Merge PDFs
          </Button>
        )}
      </div>
    </ToolPageWrapper>
  );
}
