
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
  FileShrink2,
  Signature,
  FileImage,
  Lock,
  Workflow,
  Menu,
  Layers3,
} from 'lucide-react';

const menuItems = [
  { href: '/', label: 'Dashboard', icon: LayoutGrid },
  { href: '/merge', label: 'Merge PDFs', icon: Combine },
  { href: '/split', label: 'Split PDF', icon: Split },
  { href: '/compress', label: 'Compress PDF', icon: FileShrink2 },
  { href: '/sign', label: 'Sign PDF', icon: Signature },
  { href: '/convert', label: 'Convert to TIF', icon: FileImage },
  { href: '/secure', label: 'Secure PDF', icon: Lock },
  { href: '/batch-processing', label: 'Batch Processing', icon: Workflow },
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
              <span className="font-semibold text-lg text-sidebar-foreground group-data-[collapsible=icon]:hidden">
                PDF Knife
              </span>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <Link href={item.href} legacyBehavior passHref>
                    <SidebarMenuButton
                      isActive={pathname === item.href}
                      tooltip={{ children: item.label, className: 'bg-primary' }}
                    >
                      <item.icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </Link>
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
            <SidebarTrigger asChild>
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
