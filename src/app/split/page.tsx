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
        title: 'No file selected',
        description: 'Please upload a PDF file to split.',
      });
      return;
    }
    if (splitMode === 'range' && (!range.from || !range.to)) {
      toast({
        variant: 'destructive',
        title: 'Invalid range',
        description: 'Please specify a valid page range.',
      });
      return;
    }

    setIsProcessing(true);
    setProcessedFile(null);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setProcessedFile('split_documents.zip');
    setIsProcessing(false);
  };
  
  const reset = () => {
    setFiles([]);
    setProcessedFile(null);
    setRange({ from: '', to: '' });
  };

  return (
    <ToolPageWrapper
      title="Split PDF"
      description="Extract specific pages or convert every page of your PDF into a separate document."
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
                <Label htmlFor="range">Split by range</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="all" id="all" />
                <Label htmlFor="all">Extract all pages</Label>
              </div>
            </RadioGroup>
            {splitMode === 'range' && (
              <div className="flex items-center gap-4">
                <Input
                  type="number"
                  placeholder="From page"
                  value={range.from}
                  onChange={(e) => setRange({ ...range, from: e.target.value })}
                  disabled={isProcessing}
                  className="max-w-[120px]"
                />
                <span className="text-muted-foreground">-</span>
                <Input
                  type="number"
                  placeholder="To page"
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
            <AlertTitle>Success!</AlertTitle>
            <AlertDescription>
              Your PDF has been split.
            </AlertDescription>
            <div className="mt-4 flex gap-2">
               <Button>
                <Download className="mr-2 h-4 w-4" />
                Download Split Files
              </Button>
              <Button variant="outline" onClick={reset}>
                Split Another
              </Button>
            </div>
          </Alert>
        ) : (
          <Button onClick={handleSplit} disabled={isProcessing || files.length === 0}>
            {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Split PDF
          </Button>
        )}
      </div>
    </ToolPageWrapper>
  );
}
