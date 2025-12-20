"use client";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Image from "next/image";
import Link from "next/link";

// This type is used to define the shape of our Products.
// You can use a Zod schema here if you want.
export type Product = {
  id: number | string;
  price: number;
  description: string;
  shortDescription: string;
  name: string;
  images: Record<string, string>;
  sizes: string[];
  colors: string[];
};

export const columns: ColumnDef<Product>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
  },

  {
    accessorKey: "name",
    header: "Name",
  },

  {
    accessorKey: "description",
    header: "Description",

    cell: ({ row }) => {
      const product = row.original;
      return (
        <p className="w-[50] text-sm  overflow-hidden overflow-ellipsis">
          {product.description}
        </p>
      );
    },
  },
  {
    accessorKey: "shortDescription",
    header: "Short Description",
    cell: ({ row }) => {
      const product = row.original;
      return (
        <p className="w-[50px] text-sm  overflow-hidden overflow-ellipsis">
          {product.description}
        </p>
      );
    },
  },

  {
    accessorKey: "price",
    header: ({ column }) => (
      <Button
        className="flex items-center  gap-2"
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Price
        <ArrowUpDown />
      </Button>
    ),
    cell: ({ row }) => {
      const price = parseFloat(row.getValue("price"));
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(price);

      return <div className=" font-medium">{formatted}</div>;
    },
  },
  {
    accessorKey: "colors",
    header: () => <div className="text-center">Colors</div>,
    cell: ({ row }) => {
      const product = row.original;
      return (
        <div className="flex items-center justify-center gap-2 bg-secondary px-4 py-2 rounded-md">
          {product.colors.map((color) => (
            <div
              style={{ backgroundColor: color }}
              className={` w-5 h-5 rounded-full`}
              key={color}
            />
          ))}
        </div>
      );
    },
  },
  {
    accessorKey: "images",
    header: () => <div className="text-center">Images</div>,
    cell: ({ row }) => {
      const product = row.original;
      return (
        <div className="flex items-center justify-center gap-2">
          {Object.values(product.images).map((image, i) => (
            <div className="w-9 h-9 relative " key={image}>
              <Image
                src={image}
                alt={product.colors[i]}
                fill
                className="rounded-full object-cover"
              />
            </div>
          ))}
        </div>
      );
    },
  },
  {
    accessorKey: "sizes",
    header: () => <div className="text-center">Sizes</div>,
    cell: ({ row }) => {
      const product = row.original;
      return (
        <div className="flex items-center justify-center gap-2">
          {product.colors.map((size) => (
            <div className="font-bold text-md" key={size}>
              {size}
            </div>
          ))}
        </div>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const product = row.original;

      return (
        <div className="text-right">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4  " />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() => navigator.clipboard.writeText(product.id + "")}
              >
                Copy product ID:{" "}
                <span className="text-muted-foreground text-sm">
                  {product.id as number}{" "}
                </span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />

              <DropdownMenuItem>
                <Link href={`/products/${product.id}`}>
                  View Product Details{" "}
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    },
  },
];
