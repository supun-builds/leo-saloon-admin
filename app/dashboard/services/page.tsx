
"use client";
import toast from "react-hot-toast";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Suspense, useEffect, useState } from "react";
import api from "@/lib/api";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pencil } from "lucide-react";
import DeleteProduct from "@/components/delete-product";


type Product = {
  id: string;
  sku: string;
  name: string;
  stock: number;
  status: string;
  price: number;
  compareAt: number | null;
  brand: string | null;
  model: string | null;
};

 function ServicesPage() {
  const [services, setServices] = useState<Product[]>([]);
  
  const parameters = useSearchParams();
  const[pagination,setPagination]=useState({
    pageNumber:parameters.get("pageNumber")||1,
    pageSize:parameters.get("pageSize")||1,
    totalCount:0,
    totalPages:0
  })

  useEffect(() => {
    api
      .get("/api/services", {
        params: {
          pageNumber: parameters.get("pageNumber") || 1,
          pageSize: parameters.get("pageSize") || 10,
        },
      })
      .then((res) => {
        console.log("Products API response:", res.data);
        console.log("First product sample:", res.data.products?.[0]);
        setServices(res.data.services);
        setPagination((prev) => ({
          ...prev,
          totalCount: res.data.totalCount ?? res.data.products?.length ?? 0,
          totalPages: res.data.totalPages ?? 1,
        }));
      });
  }, []);

  return (
    <div className="w-full h-full space-y-6">
      <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-4 sm:px-6 py-5 bg-white dark:bg-gray-950 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800">
        {/* Title */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Services</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage your saloon services</p>
        </div>

        {/* Stats + Action */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Total Products */}
          <div className="flex flex-col items-center justify-center px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 min-w-[100px]">
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium whitespace-nowrap">Total Services</span>
            <span className="text-lg font-bold text-gray-900 dark:text-white leading-tight">{pagination.totalCount}</span>
          </div>

          {/* Current Page */}
          <div className="flex flex-col items-center justify-center px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 min-w-[100px]">
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium whitespace-nowrap">Current Page</span>
            <span className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
              {Number(parameters.get("pageNumber") || 1)}/{pagination.totalPages || 1}
            </span>
          </div>

          <Link href="/dashboard/services/add-services">
            <Button className="cursor-pointer whitespace-nowrap">+ Add Services</Button>
          </Link>
        </div>
      </div>

      {/* Products Table */}
      <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950">
        <Table className="min-w-[1100px]">

          <TableCaption className="py-4 text-sm text-gray-500 ">
            A list of your salon Services. 
          </TableCaption>

          <TableHeader>
            <TableRow className="border-b bg-gray-50 hover:bg-gray-50 dark:bg-gray-900 dark:hover:bg-gray-900">

              <TableHead className="h-12 px-5 font-semibold text-gray-700 dark:text-gray-200">
                SKU
              </TableHead>

              <TableHead className="h-12 px-5 font-semibold text-gray-700 dark:text-gray-200">
                Name
              </TableHead>

              <TableHead className="h-12 px-5 font-semibold text-gray-700 dark:text-gray-200">
                Stock
              </TableHead>

              <TableHead className="h-12 px-5 font-semibold text-gray-700 dark:text-gray-200">
                Status
              </TableHead>

              <TableHead className="h-12 px-5 font-semibold text-gray-700 dark:text-gray-200">
                Price
              </TableHead>

              <TableHead className="h-12 px-5 font-semibold text-gray-700 dark:text-gray-200">
                Compare At
              </TableHead>

              <TableHead className="h-12 px-5 font-semibold text-gray-700 dark:text-gray-200">
                Brand
              </TableHead>

              <TableHead className="h-12 px-5 font-semibold text-gray-700 dark:text-gray-200">
                Model
              </TableHead>

              <TableHead className="h-12 px-5 font-semibold text-gray-700 dark:text-gray-200">
                Actions
              </TableHead>

            </TableRow>
          </TableHeader>

          

        </Table>
      </div>

      {/* Bottom Pagination */}
      <Pagination>
  <PaginationContent className="flex-wrap gap-1">

    {pagination.totalPages <= 1 ? (
      <PaginationItem>
        <PaginationLink href="?pageNumber=1&pageSize=10" isActive>
          1
        </PaginationLink>
      </PaginationItem>
    ) : (
      <>
        <PaginationItem>
          <PaginationPrevious
            href={`?pageNumber=${Math.max(1, Number(parameters.get("pageNumber") || 1) - 1)}&pageSize=${parameters.get("pageSize") || 10}`}
            aria-disabled={Number(parameters.get("pageNumber") || 1) <= 1}
            className={
              Number(parameters.get("pageNumber") || 1) <= 1
                ? "pointer-events-none opacity-40"
                : "cursor-pointer"
            }
          />
        </PaginationItem>

        {Array.from(
          { length: pagination.totalPages },
          (_, index) => index + 1
        ).map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              href={`?pageNumber=${page}&pageSize=${parameters.get("pageSize") || 10}`}
              isActive={
                Number(parameters.get("pageNumber") || 1) === page
              }
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}

        <PaginationItem>
          <PaginationNext
            href={`?pageNumber=${Math.min(
              pagination.totalPages,
              Number(parameters.get("pageNumber") || 1) + 1
            )}&pageSize=${parameters.get("pageSize") || 10}`}
            className="cursor-pointer"
          />
        </PaginationItem>
      </>
    )}

  </PaginationContent>
</Pagination>

    </div>
  );
}
export default function ServicesPageWrapper(){
  return(
    <Suspense fallback={<h1>Loading........</h1>}>
    <ServicesPage/>
    </Suspense>
  )
}