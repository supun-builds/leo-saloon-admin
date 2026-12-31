
"use client";

import { useState } from "react";
import { Variant } from "@/types/variant";
import { MediaInput } from "@/types/media-type";

import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "./ui/dialog";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "./ui/alert-dialog";

import MultipleMediaInput from "./multiple-media-input";

import {
    Trash2,
    Pencil,
    Plus,
    Image as ImageIcon,
} from "lucide-react";
import { formatLKR } from "@/lib/utils";

type VariantsSpaceProps = {
    variants: Variant[];
    setVariants: (variants: Variant[]) => void;
};

// Main component
export default function VariantsSpace({
    variants,
    setVariants,
}: VariantsSpaceProps) {
    return (
        <div className="w-full space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold">Service Variants</h2>
                    <p className="text-sm text-muted-foreground">
                        Manage different variations of your Service.
                    </p>
                </div>

                <span className="text-sm text-muted-foreground">
                    {variants.length} {variants.length === 1 ? "variant" : "variants"}
                </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {variants.map((variant, index) => (
                    <VariantCard
                        key={index}
                        variant={variant}
                        variants={variants}
                        setVariants={setVariants}
                    />
                ))}

                <AddVariantForm
                    variants={variants}
                    setVariants={setVariants}
                />
            </div>
        </div>
    );
}

// Variant card
function VariantCard({
    variant,
    variants,
    setVariants,
}: {
    variant: Variant;
    variants: Variant[];
    setVariants: (variants: Variant[]) => void;
}) {
    return (
        <Card className="flex flex-col min-w-0 overflow-hidden">
            <div className="p-4 flex-1 space-y-3">
                <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                        <h3 className="font-semibold truncate">
                            {variant.name}
                        </h3>

                        <p className="text-lg font-bold mt-1">
                            {formatLKR(variant.price)}
                        </p>
                    </div>

                    <span
                        className={`text-xs px-2 py-1 rounded-full shrink-0 ${
                            variant.priorConsultationRequired
                                ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                                : "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                        }`}
                    >
                        {variant.priorConsultationRequired
                            ? "Consultation required"
                            : "No consultation"}
                    </span>
                </div>

                <div className="border-t pt-3">
                    <p className="text-xs font-medium text-muted-foreground mb-2">
                        Media ({variant.media?.length ?? 0})
                    </p>

                    {variant.media && variant.media.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                            {variant.media.map((mediaItem, index) => (
                                <div
                                    key={`${mediaItem.url}-${index}`}
                                    className="w-14 h-14 rounded-md overflow-hidden border bg-muted"
                                >
                                    {mediaItem.type === "IMAGE" ? (
                                        <img
                                            src={mediaItem.url}
                                            alt={mediaItem.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : mediaItem.type === "VIDEO" ? (
                                        <video
                                            src={mediaItem.url}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex items-center justify-center w-full h-full">
                                            <ImageIcon className="h-5 w-5 text-muted-foreground" />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="h-14 flex items-center justify-center rounded-md border border-dashed">
                            <span className="text-xs text-muted-foreground">
                                No media added
                            </span>
                        </div>
                    )}
                </div>
            </div>

            <div className="flex items-center gap-2 p-3 border-t bg-muted/30">
                <EditVariantForm
                    variant={variant}
                    variants={variants}
                    setVariants={setVariants}
                />

                <DeleteVariantButton
                    variant={variant}
                    variants={variants}
                    setVariants={setVariants}
                />
            </div>
        </Card>
    );
}

// Reusable form dialog
function VariantFormDialog({
    variant,
    title,
    description,
    submitLabel,
    onSubmit,
    open,
    onOpenChange,
}: {
    variant?: Variant;
    title: string;
    description: string;
    submitLabel: string;
    onSubmit: (variant: Variant) => void;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) {
    const [name, setName] = useState(variant?.name ?? "");
    const [price, setPrice] = useState(
        variant ? String(variant.price) : "0"
    );

    const [priorConsultationRequired, setPriorConsultationRequired] =
        useState(variant?.priorConsultationRequired ?? false);

    const [media, setMedia] = useState<MediaInput[]>(
        variant?.media ? [...variant.media] : []
    );

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const parsedPrice = Number(price);

        if (!name.trim()) {
            return;
        }

        if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
            return;
        }

        onSubmit({
            name: name.trim(),
            price: parsedPrice,
            priorConsultationRequired,
            media,
        });

        resetForm();
        onOpenChange(false);
    }

    function resetForm() {
        setName(variant?.name ?? "");
        setPrice(variant ? String(variant.price) : "0");
        setPriorConsultationRequired(variant?.priorConsultationRequired ?? false);
        setMedia(variant?.media ? [...variant.media] : []);
    }
    

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    <DialogDescription>
                        {description}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                        <Label htmlFor="variant-name">
                            Variant Name
                        </Label>

                        <Input
                            id="variant-name"
                            placeholder="e.g. Premium Package"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="variant-price">
                            Price
                        </Label>

                        <Input
                            id="variant-price"
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="0.00"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            required
                        />
                    </div>

                    <div className="flex items-center justify-between rounded-lg border p-3">
                        <div className="space-y-1">
                            <Label htmlFor="variant-consultation">
                                Prior Consultation Required
                            </Label>

                            <p className="text-xs text-muted-foreground">
                                Customer must consult before purchasing.
                            </p>
                        </div>

                        <Input
                            id="variant-consultation"
                            type="checkbox"
                            className="w-4 h-4"
                            checked={priorConsultationRequired}
                            onChange={(e) =>
                                setPriorConsultationRequired(e.target.checked)
                            }
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Variant Media</Label>

                        <MultipleMediaInput
                            files={media}
                            setFiles={setMedia}
                        />
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>

                        <Button type="submit">
                            {submitLabel}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

// Add variant
function AddVariantForm({
    variants,
    setVariants,
}: VariantsSpaceProps) {
    const [isOpen, setIsOpen] = useState(false);

    function handleAdd(variant: Variant) {
        setVariants([...variants, variant]);
    }

    return (
        <>
            <Card className="min-h-[220px] border-dashed flex items-center justify-center p-4 hover:bg-muted/50 transition-colors">
                <Button
                    type="button"
                    variant="ghost"
                    className="w-full h-full min-h-[180px] flex flex-col gap-3"
                    onClick={() => setIsOpen(true)}
                >
                    <div className="rounded-full border p-3">
                        <Plus className="h-6 w-6" />
                    </div>

                    <div className="text-center">
                        <p className="font-medium">Add Variant</p>
                        <p className="text-xs text-muted-foreground mt-1">
                            Create a new Service variation
                        </p>
                    </div>
                </Button>
            </Card>

            <VariantFormDialog
                open={isOpen}
                onOpenChange={setIsOpen}
                title="Add Variant"
                description="Add a new variation to your Service."
                submitLabel="Add Variant"
                onSubmit={handleAdd}
            />
        </>
    );
}

// Edit variant
function EditVariantForm({
    variant,
    variants,
    setVariants,
}: {
    variant: Variant;
    variants: Variant[];
    setVariants: (variants: Variant[]) => void;
}) {
    const [isOpen, setIsOpen] = useState(false);

    function handleEdit(updatedVariant: Variant) {
        setVariants(
            variants.map((v) =>
                v === variant ? updatedVariant : v
            )
        );
    }

    return (
        <>
            <Button
                type="button"
                variant="outline"
                size="sm"
                className="flex-1 gap-2"
                onClick={() => setIsOpen(true)}
            >
                <Pencil className="h-3.5 w-3.5" />
                Edit
            </Button>

            <VariantFormDialog
                open={isOpen}
                onOpenChange={setIsOpen}
                variant={variant}
                title="Edit Variant"
                description="Update the details of this Service variation."
                submitLabel="Save Changes"
                onSubmit={handleEdit}
            />
        </>
    );
}

// Delete variant
function DeleteVariantButton({
    variant,
    variants,
    setVariants,
}: {
    variant: Variant;
    variants: Variant[];
    setVariants: (variants: Variant[]) => void;
}) {
    return (
        <AlertDialog>
            <AlertDialogTrigger >
                <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="text-destructive hover:text-destructive"
                >
                    <Trash2 className="h-4 w-4" />
                </Button>
            </AlertDialogTrigger>

            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        Delete Variant?
                    </AlertDialogTitle>

                    <AlertDialogDescription>
                        Are you sure you want to delete "{variant.name}"?
                        This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                    <AlertDialogCancel>
                        Cancel
                    </AlertDialogCancel>

                    <AlertDialogAction
                        onClick={() => {
                            setVariants(
                                variants.filter((v) => v !== variant)
                            );
                        }}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
                        Delete
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}