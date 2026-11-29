import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { TriangleAlert } from "lucide-react";
import type { ContentType, Workspace } from "@/domain";
import { useWorkspace } from "@/hooks/use-workspace";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import { WorkspaceShell } from "@/components/admin/shell";
import { getDetailId, getPage } from "@/components/admin/navigation";
import { Overview } from "@/components/admin/overview";
import {
  CatalogPage,
  ContentPage,
  MediaPage,
  PaymentsPage,
  StockPage,
} from "@/components/admin/list-pages";
import {
  LotEditor,
  OrderEditor,
  ProductEditor,
} from "@/components/admin/commerce-editors";
import {
  ContentEditor,
  MediaEditor,
} from "@/components/admin/editorial-editors";
import { OrderDetailPage, OrdersPage } from "@/features/orders/orders-page";
import { orderLink } from "@/features/orders/order-columns";
import {
  CustomersPage,
  PromotionsPage,
  ShippingPage,
} from "@/features/operations/operations-pages";
import {
  HandoffEditor,
  PromotionEditor,
} from "@/features/operations/operations-editors";
import { SettingsPage } from "@/features/site/settings-page";
import { StartPage } from "@/features/admin-guide/start-page";
import { CmsPage, LoungesPage } from "@/features/site/cms-page";
import { CustomerPage } from "@/features/operations/customer-page";

const ReportsPage = lazy(() =>
  import("@/features/reports/reports-page").then((module) => ({
    default: module.ReportsPage,
  })),
);
type Selection =
  | { kind: "order" | "handoff"; id: string }
  | { kind: "product" | "media" | "promotion"; id?: string }
  | { kind: "content"; id?: string; defaultType?: ContentType }
  | { kind: "lot" };
type EditorsProps = {
  data: Workspace;
  selection: Selection;
  close: () => void;
  afterSave: () => Promise<void>;
  onLot: (id: string) => void;
};
function Editor({ data, selection, close, afterSave, onLot }: EditorsProps) {
  const common = { close, afterSave };
  switch (selection.kind) {
    case "order": {
      const order = data.orders.find((item) => item.id === selection.id);
      return order ? <OrderEditor order={order} {...common} /> : null;
    }
    case "handoff": {
      const order = data.orders.find((item) => item.id === selection.id);
      return order ? <HandoffEditor order={order} {...common} /> : null;
    }
    case "promotion":
      return (
        <PromotionEditor
          record={data.promotions.find((item) => item.id === selection.id)}
          {...common}
        />
      );
    case "product":
      return (
        <ProductEditor
          product={data.products.find((item) => item.id === selection.id)}
          {...common}
        />
      );
    case "content":
      return (
        <ContentEditor
          record={data.content.find((item) => item.id === selection.id)}
          defaultType={selection.defaultType}
          data={data}
          {...common}
        />
      );
    case "media":
      return (
        <MediaEditor
          record={data.media.find((item) => item.id === selection.id)}
          {...common}
        />
      );
    case "lot":
      return <LotEditor data={data} onLot={onLot} {...common} />;
  }
}

function Loading() {
  return (
    <div className="workspace-skeleton" role="status" aria-label="กำลังโหลด">
      <Skeleton className="h-9 w-52" />
      <Skeleton className="h-40 w-full" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}

export function App() {
  const { data, error, refresh } = useWorkspace();
  const [route, setRoute] = useState(() => location.hash);
  const [selection, setSelection] = useState<Selection | null>(null);
  const [newLotId, setNewLotId] = useState<string | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const settingsDirty = useRef(false);
  const onSettingsDirty = useCallback((value: boolean) => {
    settingsDirty.current = value;
  }, []);
  const page = getPage(route);
  const detailId = getDetailId(route, "orders");
  const customerId = getDetailId(route, "customers");
  const selectedOrder = data?.orders.find((item) => item.id === detailId);
  const selectedCustomer = data?.customers.find(
    (item) => item.id === customerId,
  );
  useEffect(() => {
    const navigate = (event: HashChangeEvent) => {
      if (
        settingsDirty.current &&
        !window.confirm("ออกจากหน้านี้และทิ้งการเปลี่ยนแปลงที่ยังไม่ได้บันทึกหรือไม่")
      ) {
        history.replaceState(history.state, "", event.oldURL);
        return;
      }
      settingsDirty.current = false;
      setRoute(location.hash);
      window.scrollTo(0, 0);
      if (!document.querySelector("[role=dialog]"))
        document.getElementById("admin-main")?.focus({ preventScroll: true });
    };
    const beforeUnload = (event: BeforeUnloadEvent) => {
      if (settingsDirty.current) event.preventDefault();
    };
    window.addEventListener("hashchange", navigate);
    window.addEventListener("beforeunload", beforeUnload);
    return () => {
      window.removeEventListener("hashchange", navigate);
      window.removeEventListener("beforeunload", beforeUnload);
    };
  }, []);

  function open(next: Selection) {
    returnFocus.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setSelection(next);
  }
  const close = () => setSelection(null);
  const afterSave = async () => {
    await refresh();
    close();
  };
  const order = (id: string) => {
    location.hash = orderLink(id);
  };
  const editOrder = (id: string) => open({ kind: "order", id });
  const handoff = (id: string) => open({ kind: "handoff", id });
  const product = (id?: string) => open({ kind: "product", id });
  const content = (id?: string) => open({ kind: "content", id });
  let screen;
  if (error && !data)
    screen = (
      <Alert variant="destructive">
        <TriangleAlert />
        <AlertTitle>โหลดข้อมูลตัวอย่างไม่ได้</AlertTitle>
        <AlertDescription>
          <Button variant="outline" onClick={() => void refresh()}>
            ลองใหม่
          </Button>
        </AlertDescription>
      </Alert>
    );
  else if (!data) screen = <Loading />;
  else
    switch (page) {
      case "today":
        screen = <Overview data={data} />;
        break;
      case "start":
        screen = <StartPage />;
        break;
      case "cms":
        screen = <CmsPage data={data} />;
        break;
      case "lounges":
        screen = <LoungesPage data={data} />;
        break;
      case "orders":
        screen = detailId ? (
          selectedOrder ? (
            <OrderDetailPage
              order={selectedOrder}
              onQuick={() => editOrder(selectedOrder.id)}
              onHandoff={() => handoff(selectedOrder.id)}
            />
          ) : (
            <Alert>
              <TriangleAlert />
              <AlertTitle>ไม่พบคำสั่งซื้อ</AlertTitle>
              <AlertDescription>
                <a className="entity-link" href="#orders">
                  กลับไปที่คำสั่งซื้อ
                </a>
              </AlertDescription>
            </Alert>
          )
        ) : (
          <OrdersPage key={route} data={data} />
        );
        break;
      case "products":
        screen = <CatalogPage data={data} onOpen={product} />;
        break;
      case "customers":
        screen = customerId ? (
          selectedCustomer ? (
            <CustomerPage
              key={customerId}
              customer={selectedCustomer}
              orders={data.orders.filter(
                (order) => order.customerId === customerId,
              )}
              onSaved={refresh}
            />
          ) : (
            <Alert>
              <TriangleAlert />
              <AlertTitle>ไม่พบลูกค้า</AlertTitle>
              <AlertDescription>
                <a className="entity-link" href="#customers">
                  กลับไปรายชื่อลูกค้า
                </a>
              </AlertDescription>
            </Alert>
          )
        ) : (
          <CustomersPage data={data} />
        );
        break;
      case "promotions":
        screen = (
          <PromotionsPage
            data={data}
            onOpen={(id) => open({ kind: "promotion", id })}
          />
        );
        break;
      case "stock":
        screen = (
          <StockPage
            key={route}
            data={data}
            onReceive={() => open({ kind: "lot" })}
            newLotId={newLotId}
          />
        );
        break;
      case "shipping":
        screen = (
          <ShippingPage data={data} onTrack={editOrder} onHandoff={handoff} />
        );
        break;
      case "payments":
        screen = <PaymentsPage key={route} data={data} />;
        break;
      case "reports":
        screen = (
          <Suspense fallback={<Loading />}>
            <ReportsPage data={data} />
          </Suspense>
        );
        break;
      case "content":
        screen = (
          <ContentPage
            key={route}
            data={data}
            onOpen={content}
            onCreate={(defaultType) => open({ kind: "content", defaultType })}
          />
        );
        break;
      case "media":
        screen = (
          <MediaPage data={data} onOpen={(id) => open({ kind: "media", id })} />
        );
        break;
      case "site":
        screen = (
          <SettingsPage
            settings={data.siteSettings}
            onDirty={onSettingsDirty}
            onSaved={refresh}
          />
        );
        break;
    }
  return (
    <>
      <WorkspaceShell
        page={page}
        detailLabel={selectedOrder?.number ?? selectedCustomer?.name}
        workspace={data ?? null}
        onOrder={order}
        onProduct={product}
        onContent={content}
      >
        {screen}
      </WorkspaceShell>
      <Sheet
        open={selection !== null}
        onOpenChange={(value) => {
          if (!value) close();
        }}
      >
        {selection && data && (
          <SheetContent
            className="admin-editor"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              const target = returnFocus.current;
              if (target?.isConnected) target.focus({ preventScroll: true });
              else
                document
                  .getElementById("admin-main")
                  ?.focus({ preventScroll: true });
            }}
          >
            <Editor
              data={data}
              selection={selection}
              close={close}
              afterSave={afterSave}
              onLot={setNewLotId}
            />
          </SheetContent>
        )}
      </Sheet>
      <Toaster position="bottom-right" richColors />
    </>
  );
}
