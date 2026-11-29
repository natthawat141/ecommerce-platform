import {
  ArrowDown,
  ArrowDownUp,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { NoResults } from "@/components/admin/common";

export function DataTable<Row extends { id: string }>({
  rows,
  columns,
  total,
  label,
  emptyText,
  pageSize = 25,
  highlightId,
}: {
  rows: Row[];
  columns: ColumnDef<Row>[];
  total: number;
  label: string;
  emptyText?: string;
  pageSize?: number;
  highlightId?: string | null;
}) {
  const table = useReactTable({
    data: rows,
    columns,
    getRowId: (row) => row.id,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    initialState: { pagination: { pageIndex: 0, pageSize } },
  });
  const { pageIndex, pageSize: limit } = table.getState().pagination;
  const displayed = table.getRowModel().rows;
  return (
    <>
      {rows.length ? (
        <div
          className="data-overflow"
          tabIndex={0}
          role="region"
          aria-label={label}
        >
          <Table aria-label={label}>
            <TableHeader>
              {table.getHeaderGroups().map((group) => (
                <TableRow key={group.id}>
                  {group.headers.map((header) => {
                    const sorted = header.column.getIsSorted();
                    const Icon =
                      sorted === "asc"
                        ? ArrowUp
                        : sorted === "desc"
                          ? ArrowDown
                          : ArrowDownUp;
                    return (
                      <TableHead
                        key={header.id}
                        aria-sort={
                          sorted === "asc"
                            ? "ascending"
                            : sorted === "desc"
                              ? "descending"
                              : undefined
                        }
                      >
                        {header.isPlaceholder ? null : header.column.getCanSort() ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="column-sort"
                            onClick={header.column.getToggleSortingHandler()}
                          >
                            {flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
                            )}
                            <Icon data-icon="inline-end" />
                          </Button>
                        ) : (
                          flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )
                        )}
                      </TableHead>
                    );
                  })}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {displayed.map((row) => (
                <TableRow key={row.id} data-recent={row.id === highlightId}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <NoResults
          text={
            emptyText ??
            (total ? "ลองเปลี่ยนคำค้นหาหรือตัวกรอง" : "ยังไม่มีรายการในหน้านี้")
          }
        />
      )}
      <div className="list-footer table-pagination" aria-label="หน้าของตาราง">
        <span aria-live="polite">
          {rows.length
            ? pageIndex * limit +
              1 +
              "–" +
              (pageIndex * limit + displayed.length)
            : "0"}{" "}
          จาก {rows.length} รายการ
          {total !== rows.length ? " (ทั้งหมด " + total + ")" : ""}
        </span>
        <div className="pager">
          <Button
            size="icon-sm"
            variant="outline"
            aria-label="หน้าก่อนหน้า"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          >
            <ChevronLeft />
          </Button>
          <span>
            หน้า {pageIndex + 1} / {Math.max(1, table.getPageCount())}
          </span>
          <Button
            size="icon-sm"
            variant="outline"
            aria-label="หน้าถัดไป"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
          >
            <ChevronRight />
          </Button>
        </div>
      </div>
    </>
  );
}
