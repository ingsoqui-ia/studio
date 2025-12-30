import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Combine,
  Split,
  FileShrink2,
  Signature,
  FileImage,
  Lock,
  Workflow,
  Icon,
} from 'lucide-react';
import Link from 'next/link';

type Tool = {
  href: string;
  icon: Icon;
  title: string;
  description: string;
};

const tools: Tool[] = [
  {
    href: '/merge',
    icon: Combine,
    title: 'Merge PDFs',
    description: 'Combine multiple PDF files into one single document.',
  },
  {
    href: '/split',
    icon: Split,
    title: 'Split PDF',
    description: 'Extract pages or create separate PDFs for each page.',
  },
  {
    href: '/compress',
    icon: FileShrink2,
    title: 'Compress PDF',
    description: 'Reduce file size while maintaining optimal quality.',
  },
  {
    href: '/sign',
    icon: Signature,
    title: 'Sign PDF',
    description: 'Add your digital or handwritten signature to documents.',
  },
  {
    href: '/convert',
    icon: FileImage,
    title: 'Convert to TIF',
    description: 'Transform PDF pages into high-quality TIF images.',
  },
  {
    href: '/secure',
    icon: Lock,
    title: 'Secure PDF',
    description: 'Encrypt and protect your PDFs with a strong password.',
  },
  {
    href: '/batch-processing',
    icon: Workflow,
    title: 'Batch Processing',
    description: 'Automate tasks with custom workflows for multiple files.',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">PDF Swiss Army Knife</h1>
        <p className="text-muted-foreground">
          Your all-in-one toolkit for PDF manipulation, right in your browser.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <Link href={tool.href} key={tool.href} className="group">
            <Card className="h-full transition-all duration-200 group-hover:border-primary group-hover:shadow-lg">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="rounded-lg bg-primary/10 p-3 text-primary">
                  <tool.icon className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle>{tool.title}</CardTitle>
                  <CardDescription className="mt-1">
                    {tool.description}
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
