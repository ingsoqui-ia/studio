
'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import {
  LayoutGrid,
  Combine,
  Split,
  FileMinus2,
  Signature,
  FileImage,
  Lock,
  Workflow,
  Menu,
  Layers3,
} from 'lucide-react';

const menuItems = [
  { href: '/', label: 'Panel', icon: LayoutGrid },
  { href: '/merge', label: 'Unir PDFs', icon: Combine },
  { href: '/split', label: 'Dividir PDF', icon: Split },
  { href: '/compress', label: 'Comprimir PDF', icon: FileMinus2 },
  { href: '/sign', label: 'Firmar PDF', icon: Signature },
  { href: '/convert', label: 'Convertir a TIF', icon: FileImage },
  { href: '/secure', label: 'Proteger PDF', icon: Lock },
  { href: '/batch-processing', label: 'Procesamiento por Lotes', icon: Workflow },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <div className="relative flex min-h-screen w-full">
        <Sidebar>
          <SidebarHeader className="p-2">
            <Link
              href="/"
              className="flex items-center gap-2.5 rounded-lg px-2 py-1.5"
            >
              <Layers3 className="size-6 shrink-0 text-primary" />
              <span className="text-lg font-semibold text-sidebar-foreground group-data-[collapsible=icon]:hidden">
                PDF Knife
              </span>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={{ children: item.label, className: 'bg-primary' }}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>

        <div className="flex flex-1 flex-col">
          <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-md md:hidden">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <Layers3 className="h-6 w-6 text-primary" />
              <span>PDF Knife</span>
            </Link>
            <SidebarTrigger>
              <Button size="icon" variant="outline">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SidebarTrigger>
          </header>
          <SidebarInset>
            <main className="flex-1 p-4 md:p-8">{children}</main>
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}
