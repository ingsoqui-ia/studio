import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Combine,
  Split,
  FileMinus2,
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
    title: 'Unir PDFs',
    description: 'Combina múltiples archivos PDF en un solo documento.',
  },
  {
    href: '/split',
    icon: Split,
    title: 'Dividir PDF',
    description: 'Extrae páginas o crea PDFs separados para cada página.',
  },
  {
    href: '/compress',
    icon: FileMinus2,
    title: 'Comprimir PDF',
    description: 'Reduce el tamaño del archivo manteniendo una calidad óptima.',
  },
  {
    href: '/sign',
    icon: Signature,
    title: 'Firmar PDF',
    description: 'Añade tu firma digital o manuscrita a los documentos.',
  },
  {
    href: '/convert',
    icon: FileImage,
    title: 'Convertir a TIF',
    description: 'Transforma páginas de PDF en imágenes TIF de alta calidad.',
  },
  {
    href: '/secure',
    icon: Lock,
    title: 'Proteger PDF',
    description: 'Encripta y protege tus PDFs con una contraseña segura.',
  },
  {
    href: '/batch-processing',
    icon: Workflow,
    title: 'Procesamiento por Lotes',
    description: 'Automatiza tareas con flujos de trabajo personalizados para múltiples archivos.',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Navaja Suiza para PDF</h1>
        <p className="text-muted-foreground">
          Tu conjunto de herramientas todo en uno para la manipulación de PDF, directamente en tu navegador.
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
