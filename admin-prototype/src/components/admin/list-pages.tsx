import { useMemo, useState } from "react";
import { File, ImageIcon, PackagePlus, Plus, Wallet } from "lucide-react";
import type { ColumnDef } from "@tanstack/react-table";
import type {
  Content,
  ContentType,
  Lot,
  Payment,
  Product,
  Stock,
  Workspace,
} from "@/domain";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { DataTable } from "@/components/patterns/data-table";
import { fixtureDate } from "@/fixtures";
import {
  contentTypes,
  displayDate,
  includes,
  isExpiringLot,
  thb,
} from "@/lib/presentation";
import {
  ListCard,
  ListFooter,
  NoResults,
  PageTitle,
  RowMenu,
  SearchBox,
  Status,
  Toolbar,
} from "./common";

const viewParam = (key: string) =>
  new URLSearchParams(location.hash.split("?")[1]).get(key);

type Open = (id?: string) => void;
type InventoryRow = Stock & { id: string };
const productTabs = [
  ["all", "ทั้งหมด"],
  ["published", "เผยแพร่แล้ว"],
  ["draft", "ฉบับร่าง"],
] as const;
const stockTabs = [
  ["inventory", "ยอดสต็อก"],
  ["lots", "ล็อตสินค้า"],
] as const;
const paymentTabs = [
  ["all", "ทั้งหมด"],
  ["pending", "รอยืนยัน"],
  ["review", "ยอดไม่ตรง"],
  ["verified", "ยืนยันแล้ว"],
] as const;
const contentTabs = [
  ["all", "ทั้งหมด"],
  ["page", "หน้าเว็บ"],
  ["article", "บทความ"],
  ["product_story", "เรื่องราวสินค้า"],
] as const;

export function CatalogPage({
  data,
  onOpen,
}: {
  data: Workspace;
  onOpen: Open;
}) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const rows = data.products.filter(
    (item) =>
      (filter === "all" || item.status === filter) &&
      includes(query, item.name, item.sku, item.handle),
  );
  const columns = useMemo<ColumnDef<Product>[]>(
    () => [
      {
        accessorKey: "name",
        header: "สินค้า",
        cell: ({ row: { original: item } }) => (
          <div className="catalog-identity">
            {item.image ? (
              <img src={item.image} alt="" width="42" height="42" />
            ) : (
              <span className="neutral-thumb">
                <ImageIcon />
              </span>
            )}
            <div>
              <Button
                variant="link"
                className="table-name"
                onClick={() => onOpen(item.id)}
              >
                {item.name}
              </Button>
              <span className="cell-secondary">{item.handle}</span>
            </div>
          </div>
        ),
      },
      {
        accessorKey: "sku",
        header: "SKU",
        cell: ({ row: { original: item } }) => (
          <span className="code-text">{item.sku}</span>
        ),
      },
      {
        accessorKey: "priceThb",
        header: "ราคา",
        cell: ({ row: { original: item } }) => (
          <span className="money-cell">{thb(item.priceThb)}</span>
        ),
      },
      {
        accessorKey: "status",
        header: "สถานะ",
        cell: ({ row: { original: item } }) => <Status value={item.status} />,
      },
      {
        id: "actions",
        header: () => <span className="sr-only">จัดการสินค้า</span>,
        cell: ({ row: { original: item } }) => (
          <div className="text-right">
            <RowMenu
              label={"จัดการ " + item.name}
              action={item.status === "draft" ? "แก้ฉบับร่าง" : "ดูรายละเอียด"}
              onAction={() => onOpen(item.id)}
            />
          </div>
        ),
      },
    ],
    [onOpen],
  );
  return (
    <>
      <PageTitle
        title="สินค้า"
        description="จัดการข้อมูลสินค้า รหัส SKU และราคาขาย"
        action={
          <Button onClick={() => onOpen()}>
            <Plus data-icon="inline-start" />
            เพิ่มสินค้าร่าง
          </Button>
        }
      />
      <ListCard>
        <Toolbar tabs={productTabs} value={filter} onTab={setFilter}>
          <SearchBox
            label="ค้นหาชื่อสินค้าหรือ SKU"
            value={query}
            onChange={setQuery}
          />
        </Toolbar>
        <DataTable
          rows={rows}
          columns={columns}
          total={data.products.length}
          label="ตารางสินค้า"
        />
      </ListCard>
    </>
  );
}

const inventoryColumns: ColumnDef<InventoryRow>[] = [
  {
    accessorKey: "product",
    header: "สินค้า",
    cell: ({ row: { original: item } }) => (
      <div>
        <strong className="cell-label">{item.product}</strong>
        <span className="cell-secondary">{item.sku}</span>
      </div>
    ),
  },
  { accessorKey: "location", header: "คลัง" },
  {
    accessorKey: "onHand",
    header: "คงเหลือ",
    cell: ({ row: { original: item } }) => (
      <span className="money-cell">{item.onHand}</span>
    ),
  },
  {
    accessorKey: "reserved",
    header: "จองแล้ว",
    cell: ({ row: { original: item } }) => (
      <span className="money-cell">{item.reserved}</span>
    ),
  },
  {
    id: "available",
    accessorFn: (item) => Math.max(0, item.onHand - item.reserved),
    header: "พร้อมขาย",
    cell: ({ getValue }) => (
      <strong className="money-cell">{getValue<number>()}</strong>
    ),
  },
];
const lotColumns: ColumnDef<Lot>[] = [
  {
    accessorKey: "code",
    header: "เลขล็อต",
    cell: ({ row: { original: item } }) => (
      <div>
        <strong className="cell-label">{item.code}</strong>
        <span className="cell-secondary">{item.location}</span>
      </div>
    ),
  },
  {
    accessorKey: "sku",
    header: "SKU",
    cell: ({ row: { original: item } }) => (
      <span className="code-text">{item.sku}</span>
    ),
  },
  {
    accessorKey: "expiresOn",
    header: "วันหมดอายุ",
    cell: ({ row: { original: item } }) => displayDate(item.expiresOn),
  },
  {
    accessorKey: "receivedQuantity",
    header: "รับเข้า",
    cell: ({ row: { original: item } }) => (
      <span className="money-cell">{item.receivedQuantity}</span>
    ),
  },
  {
    accessorKey: "remaining",
    header: "คงเหลือ",
    cell: ({ row: { original: item } }) => (
      <span className="money-cell">{item.remaining}</span>
    ),
  },
  {
    accessorKey: "status",
    header: "ผลตรวจรับ",
    cell: ({ row: { original: item } }) => <Status value={item.status} />,
  },
];

export function StockPage({
  data,
  onReceive,
  newLotId,
}: {
  data: Workspace;
  onReceive: () => void;
  newLotId: string | null;
}) {
  const expiringOnly = viewParam("view") === "expiring";
  const [view, setView] = useState({
    tab: expiringOnly ? "lots" : "inventory",
    query: "",
    after: newLotId,
  });
  const { tab: active, query } =
    view.after === newLotId ? view : { tab: "lots", query: "" };
  const inventory = data.stock
    .filter((item) => includes(query, item.product, item.sku, item.location))
    .map((item) => ({
      ...item,
      id: JSON.stringify([item.sku, item.location]),
    }));
  const lots = data.lots.filter(
    (item) =>
      (!expiringOnly || isExpiringLot(item, fixtureDate)) &&
      includes(query, item.code, item.sku, item.location),
  );
  return (
    <>
      <PageTitle
        title="สต็อกและล็อต"
        description="ตรวจจำนวนพร้อมขาย และจัดการข้อมูลรับสินค้าแยกตามล็อต"
        action={
          <Button onClick={onReceive}>
            <PackagePlus data-icon="inline-start" />
            รับล็อตสินค้า
          </Button>
        }
      />
      <ListCard>
        {expiringOnly && (
          <div className="list-heading">
            <div>
              <h2>ล็อตใกล้หมดอายุ</h2>
              <p>คงเหลือและหมดอายุภายใน 60 วัน</p>
            </div>
            <Button variant="outline" asChild>
              <a href="#stock">ล้างตัวกรอง</a>
            </Button>
          </div>
        )}
        <Toolbar
          tabs={expiringOnly ? undefined : stockTabs}
          value={active}
          onTab={(tab) => setView({ tab, query: "", after: newLotId })}
        >
          <SearchBox
            label={
              active === "lots" ? "ค้นหา SKU หรือเลขล็อต" : "ค้นหาชื่อสินค้าหรือ SKU"
            }
            value={query}
            onChange={(text) =>
              setView({ tab: active, query: text, after: newLotId })
            }
          />
        </Toolbar>
        {active === "lots" ? (
          <DataTable
            key="lots"
            rows={lots}
            columns={lotColumns}
            total={data.lots.length}
            highlightId={newLotId}
            label="ตารางล็อตสินค้า"
          />
        ) : (
          <DataTable
            key="inventory"
            rows={inventory}
            columns={inventoryColumns}
            total={data.stock.length}
            label="ตารางสต็อก"
          />
        )}
        <div className="list-footer">
          {active === "lots"
            ? "ล็อตที่รับในเดโมแสดงแยกจากยอดพร้อมขาย"
            : "พร้อมขาย = คงเหลือ − จองแล้ว"}
        </div>
      </ListCard>
    </>
  );
}

const paymentColumns: ColumnDef<Payment>[] = [
  {
    accessorKey: "orderNumber",
    header: "คำสั่งซื้อ",
    cell: ({ row: { original: item } }) => (
      <div className="catalog-identity">
        <span className="neutral-thumb payment-thumb">
          <Wallet />
        </span>
        <div>
          <strong className="cell-label">{item.orderNumber}</strong>
          <span className="cell-secondary">{item.updatedAt}</span>
        </div>
      </div>
    ),
  },
  {
    accessorKey: "reference",
    header: "เลขอ้างอิง",
    cell: ({ row: { original: item } }) => (
      <span className="code-text">{item.reference}</span>
    ),
  },
  {
    accessorKey: "expectedThb",
    header: "ยอดที่ต้องชำระ",
    cell: ({ row: { original: item } }) => (
      <span className="money-cell">{thb(item.expectedThb)}</span>
    ),
  },
  {
    accessorKey: "receivedThb",
    header: "ยอดที่ได้รับ",
    cell: ({ row: { original: item } }) => (
      <span className="money-cell">
        {item.receivedThb === null ? "—" : thb(item.receivedThb)}
      </span>
    ),
  },
  {
    accessorKey: "status",
    header: "สถานะ",
    cell: ({ row: { original: item } }) => <Status value={item.status} />,
  },
];

export function PaymentsPage({ data }: { data: Workspace }) {
  const [filter, setFilter] = useState(() =>
    viewParam("status") === "review" ? "review" : "all",
  );
  const [query, setQuery] = useState("");
  const rows = data.payments.filter(
    (item) =>
      (filter === "all" || item.status === filter) &&
      includes(query, item.orderNumber, item.reference),
  );
  return (
    <>
      <PageTitle
        title="การชำระเงิน"
        description="ตรวจสถานะและเปรียบเทียบยอดในแต่ละคำสั่งซื้อ"
      />
      <ListCard>
        <Toolbar tabs={paymentTabs} value={filter} onTab={setFilter}>
          <SearchBox
            label="ค้นหาคำสั่งซื้อหรือเลขอ้างอิง"
            value={query}
            onChange={setQuery}
          />
        </Toolbar>
        <DataTable
          rows={rows}
          columns={paymentColumns}
          total={data.payments.length}
          label="ตารางการชำระเงิน"
        />
      </ListCard>
    </>
  );
}

export function ContentPage({
  data,
  onOpen,
  onCreate,
}: {
  data: Workspace;
  onOpen: Open;
  onCreate: (type: ContentType | undefined) => void;
}) {
  const [filter, setFilter] = useState(
    () =>
      contentTabs.find(([type]) => type === viewParam("type"))?.[0] ?? "all",
  );
  const [query, setQuery] = useState("");
  const draftsOnly = viewParam("status") === "draft";
  const rows = data.content.filter(
    (item) =>
      (!draftsOnly || item.status === "draft") &&
      (filter === "all" || item.type === filter) &&
      includes(
        query,
        item.titleTh,
        item.titleEn,
        item.slug,
        item.commerceSku ?? "",
      ),
  );
  const columns = useMemo<ColumnDef<Content>[]>(
    () => [
      {
        accessorKey: "titleTh",
        header: "ชื่อเนื้อหา",
        cell: ({ row: { original: item } }) => (
          <div className="catalog-identity">
            <span className="neutral-thumb">
              <File />
            </span>
            <div>
              <Button
                variant="link"
                className="table-name"
                onClick={() => onOpen(item.id)}
              >
                {item.titleTh}
              </Button>
              <span className="cell-secondary">{item.titleEn}</span>
            </div>
          </div>
        ),
      },
      {
        accessorKey: "type",
        header: "ประเภท",
        cell: ({ row: { original: item } }) => contentTypes[item.type],
      },
      {
        accessorKey: "status",
        header: "สถานะ",
        cell: ({ row: { original: item } }) => <Status value={item.status} />,
      },
      { accessorKey: "updatedAt", header: "แก้ไขล่าสุด", enableSorting: false },
      {
        id: "actions",
        header: () => <span className="sr-only">จัดการเนื้อหา</span>,
        cell: ({ row: { original: item } }) => (
          <div className="text-right">
            <RowMenu
              label={"จัดการ " + item.titleTh}
              action={item.status === "draft" ? "แก้ฉบับร่าง" : "ดูเนื้อหา"}
              onAction={() => onOpen(item.id)}
            />
          </div>
        ),
      },
    ],
    [onOpen],
  );
  return (
    <>
      <PageTitle
        title="เนื้อหา"
        description="จัดการหน้าเว็บ บทความ และเรื่องราวสินค้า"
        action={
          <Button
            onClick={() => onCreate(filter === "all" ? undefined : filter)}
          >
            <Plus data-icon="inline-start" />
            {filter === "all"
              ? "สร้างเนื้อหาร่าง"
              : "สร้าง" + contentTypes[filter] + "ร่าง"}
          </Button>
        }
      />
      <ListCard>
        {draftsOnly && (
          <div className="list-heading">
            <h2>เนื้อหาฉบับร่าง</h2>
            <Button variant="outline" asChild>
              <a href="#content">ล้างตัวกรอง</a>
            </Button>
          </div>
        )}
        <Toolbar
          tabs={contentTabs}
          value={filter}
          onTab={(value) => {
            const match = contentTabs.find(([type]) => type === value);
            if (match) setFilter(match[0]);
          }}
        >
          <SearchBox
            label="ค้นหาเนื้อหาหรือ SKU"
            value={query}
            onChange={setQuery}
          />
        </Toolbar>
        <DataTable
          rows={rows}
          columns={columns}
          total={data.content.length}
          label="ตารางเนื้อหา"
        />
      </ListCard>
    </>
  );
}

export function MediaPage({ data, onOpen }: { data: Workspace; onOpen: Open }) {
  const [query, setQuery] = useState("");
  const rows = data.media.filter((item) =>
    includes(query, item.filename, item.alt),
  );
  return (
    <>
      <PageTitle
        title="คลังสื่อ"
        description="เลือกภาพสำหรับใช้บนเว็บไซต์และจัดการคำอธิบายรูป"
        action={
          <Button onClick={() => onOpen()}>
            <Plus data-icon="inline-start" />
            เพิ่มรูป
          </Button>
        }
      />
      <ListCard>
        <Toolbar>
          <SearchBox
            label="ค้นหาชื่อไฟล์หรือคำอธิบาย"
            value={query}
            onChange={setQuery}
          />
        </Toolbar>
        {rows.length ? (
          <div className="media-grid">
            {rows.map((item) => (
              <Card key={item.id} className="media-tile">
                <img src={item.url} alt={item.alt} />
                <CardContent>
                  <h2 title={item.filename}>{item.filename}</h2>
                  <p>{item.alt || "ยังไม่มีคำอธิบายรูป"}</p>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onOpen(item.id)}
                    aria-label={"แก้คำอธิบาย " + item.filename}
                  >
                    แก้คำอธิบาย
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <NoResults />
        )}
        <ListFooter visible={rows.length} total={data.media.length} unit="รูป" />
      </ListCard>
    </>
  );
}
