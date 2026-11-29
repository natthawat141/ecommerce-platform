import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  CircleHelp,
  Command as CommandIcon,
  LayoutDashboard,
  RotateCcw,
  Search,
} from "lucide-react";
import { customerLink } from "@/features/operations/customer-page";
import type { Page, Workspace } from "@/domain";
import { groups, goTo, navItems } from "./navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

function AdminSidebar({ page }: { page: Page }) {
  const { setOpenMobile } = useSidebar();
  return (
    <Sidebar collapsible="icon" role="navigation" aria-label="เมนูหลังบ้าน">
      <SidebarHeader className="admin-brand">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" tooltip="MARAURA Admin" asChild>
              <a href="#today" onClick={() => setOpenMobile(false)}>
                <span className="brand-letter" aria-hidden="true">
                  M
                </span>
                <span className="brand-name">
                  <strong>MARAURA</strong>
                  <small>ระบบจัดการร้านค้า</small>
                </span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        {groups.map((group) => (
          <SidebarGroup key={group.label} className="admin-nav-group">
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarMenu>
              {group.items.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    asChild
                    isActive={page === item.id}
                    tooltip={item.title}
                  >
                    <a
                      href={"#" + item.id}
                      aria-current={page === item.id ? "page" : undefined}
                      onClick={() => setOpenMobile(false)}
                    >
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}

function AdminMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="admin-account"
          aria-label="เมนูบัญชีทดลอง"
        >
          <Avatar>
            <AvatarFallback>MA</AvatarFallback>
          </Avatar>
          <span>ผู้ดูแลร้าน</span>
          <ChevronDown data-icon="inline-end" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44">
        <DropdownMenuLabel>บัญชีตัวอย่าง</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem onSelect={() => goTo("today")}>
            <LayoutDashboard />
            ภาพรวมงาน
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => location.reload()}>
            <RotateCcw />
            คืนค่าเริ่มต้น
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function WorkspaceShell({
  page,
  detailLabel,
  workspace,
  onOrder,
  onProduct,
  onContent,
  children,
}: {
  page: Page;
  detailLabel?: string;
  workspace: Workspace | null;
  onOrder: (id: string) => void;
  onProduct: (id: string) => void;
  onContent: (id: string) => void;
  children: ReactNode;
}) {
  const [search, setSearch] = useState(false);
  const [expanded, setExpanded] = useState(() => {
    try {
      return localStorage.getItem("maraura-demo-sidebar") !== "collapsed";
    } catch {
      return true;
    }
  });
  function setSidebarOpen(value: boolean) {
    setExpanded(value);
    try {
      localStorage.setItem(
        "maraura-demo-sidebar",
        value ? "expanded" : "collapsed",
      );
    } catch {
      /* Session state still applies. */
    }
  }
  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearch((value) => !value);
      }
    };
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);
  const current = navItems.find((item) => item.id === page)?.title;
  function select(action: () => void) {
    setSearch(false);
    action();
  }
  return (
    <SidebarProvider
      open={expanded}
      onOpenChange={setSidebarOpen}
      style={
        {
          "--sidebar-width": "15rem",
          "--sidebar-width-icon": "3.5rem",
        } as CSSProperties
      }
    >
      <a
        className="skip-link"
        href="#admin-main"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("admin-main")?.focus();
        }}
      >
        ข้ามไปที่เนื้อหา
      </a>
      <AdminSidebar page={page} />
      <SidebarInset className="admin-area">
        <header className="app-topbar">
          <div className="topbar-path">
            <SidebarTrigger aria-label="เปิดหรือย่อเมนู" />
            <Separator orientation="vertical" className="topbar-separator" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="breadcrumb-home">
                  หลังบ้าน
                </BreadcrumbItem>
                <BreadcrumbSeparator className="breadcrumb-home" />
                <BreadcrumbItem>
                  {detailLabel ? (
                    <BreadcrumbLink href={"#" + page}>{current}</BreadcrumbLink>
                  ) : (
                    <BreadcrumbPage>{current}</BreadcrumbPage>
                  )}
                </BreadcrumbItem>
                {detailLabel && (
                  <>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage>{detailLabel}</BreadcrumbPage>
                    </BreadcrumbItem>
                  </>
                )}
              </BreadcrumbList>
            </Breadcrumb>
          </div>
          <div className="topbar-actions">
            <Button
              variant="outline"
              className="command-trigger"
              onClick={() => setSearch(true)}
              aria-label="ค้นหาทั้งระบบ"
            >
              <Search data-icon="inline-start" />
              <span>ค้นหาทั้งระบบ</span>
              <kbd>
                <CommandIcon />K
              </kbd>
            </Button>
            <AdminMenu />
          </div>
        </header>
        <div id="admin-main" className="workspace-main" tabIndex={-1}>
          {children}
        </div>
      </SidebarInset>
      <Dialog open={search} onOpenChange={setSearch}>
        <DialogContent className="admin-command">
          <DialogHeader className="sr-only">
            <DialogTitle>ค้นหาทั้งระบบ</DialogTitle>
            <DialogDescription>
              ข้ามไปยังเมนู คำสั่งซื้อ สินค้า ลูกค้า หรือเนื้อหา
            </DialogDescription>
          </DialogHeader>
          <Command>
            <CommandInput placeholder="ค้นหาเมนู คำสั่งซื้อ สินค้า ลูกค้า หรือเนื้อหา…" />
            <CommandList>
              <CommandEmpty>
                <CircleHelp />
                ไม่เจอรายการที่ตรงกับคำค้น
              </CommandEmpty>
              <CommandGroup heading="เมนูหลังบ้าน">
                {navItems.map((item) => (
                  <CommandItem
                    value={item.title}
                    key={item.id}
                    onSelect={() => select(() => goTo(item.id))}
                  >
                    <item.icon />
                    {item.title}
                    <ArrowUpRight className="ml-auto" />
                  </CommandItem>
                ))}
              </CommandGroup>
              {!!workspace?.orders.length && (
                <CommandGroup heading="ออเดอร์">
                  {workspace.orders.map((order) => (
                    <CommandItem
                      key={order.id}
                      value={order.number + " " + order.recipient}
                      onSelect={() => select(() => onOrder(order.id))}
                    >
                      {order.number}{" "}
                      <span className="text-muted-foreground">
                        {order.recipient}
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
              {!!workspace?.products.length && (
                <CommandGroup heading="สินค้า">
                  {workspace.products.map((product) => (
                    <CommandItem
                      key={product.id}
                      value={product.name + " " + product.sku}
                      onSelect={() =>
                        select(() => {
                          goTo("products");
                          onProduct(product.id);
                        })
                      }
                    >
                      {product.name}{" "}
                      <span className="text-muted-foreground">
                        {product.sku}
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
              {!!workspace?.customers.length && (
                <CommandGroup heading="ลูกค้า">
                  {workspace.customers.map((customer) => (
                    <CommandItem
                      key={customer.id}
                      value={customer.name + " " + customer.email}
                      onSelect={() =>
                        select(() => {
                          location.hash = customerLink(customer.id);
                        })
                      }
                    >
                      {customer.name}
                      <span className="text-muted-foreground">
                        {customer.email}
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
              {!!workspace?.content.length && (
                <CommandGroup heading="เนื้อหา">
                  {workspace.content.map((item) => (
                    <CommandItem
                      key={item.id}
                      value={item.titleTh + " " + item.titleEn}
                      onSelect={() =>
                        select(() => {
                          goTo("content");
                          onContent(item.id);
                        })
                      }
                    >
                      {item.titleTh}
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  );
}
