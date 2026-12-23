"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import api from "@/lib/api";
import { Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function DeleteProduct({
  product,
  onDeleted,
}: {
  product: any;
  onDeleted?: () => void;
}) {
  const [productName, setProductName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const isConfirmed = productName.trim() === product.name;

  async function handleDelete() {
    if (!isConfirmed) {
      toast.error("Please enter the exact product name to confirm deletion");
      return;
    }

    setIsLoading(true);
    try {
      await api.delete("/api/products", {
        params: { id: product.id },
      });
      toast.success(`Product "${product.name}" deleted successfully`);
      setOpen(false);
      setProductName("");

      if (onDeleted) {
        onDeleted();
      } else {
        router.refresh();
        window.location.reload();
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to delete product");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Trash className="w-5 h-5 cursor-pointer text-red-500 hover:text-red-700 transition-colors" />
      </DialogTrigger>

      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Delete Product</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete <strong>&quot;{product.name}&quot;</strong>?
            This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <FieldGroup>
          <Field>
            <Label htmlFor="delete-product-name">
              Type <strong>{product.name}</strong> to confirm:
            </Label>
            <Input
              id="delete-product-name"
              name="name"
              placeholder={product.name}
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              disabled={isLoading}
            />
          </Field>
        </FieldGroup>

        <DialogFooter className="gap-2 sm:gap-0">
          <DialogClose render={<Button variant="outline" disabled={isLoading}>Cancel</Button>} />
          <Button
            className="bg-red-600 hover:bg-red-700 text-white"
            onClick={handleDelete}
            disabled={!isConfirmed || isLoading}
          >
            {isLoading && <Spinner className="mr-2" />}
            {isLoading ? "Deleting..." : "Delete Product"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
