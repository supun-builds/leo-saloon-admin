"use client";

import MultipleMediaInput from "@/components/multiple-media-input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import VariantsSpace from "@/components/variants-space";
import api from "@/lib/api";
import { uploadMultipleMedia } from "@/lib/uploadMultipleMedia";
import { MediaInput } from "@/types/media-type";
import { sampleVariants, Variant } from "@/types/variant";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

const SERVICE_CATEGORIES = [
	"HAIR",
	"NAILS",
	"SKIN",
	"MASSAGE",
	"MALE",
	"FEMALE",
	"WEDDING",
] as const;

type ServiceCategory = (typeof SERVICE_CATEGORIES)[number];

export default function AddServicePage() {
	const router = useRouter();

	const [isLoading, setIsLoading] = useState(false);

	const [name, setName] = useState("");
	const [description, setDescription] = useState("");
	const [price, setPrice] = useState("0");
	const [estimatedTimeInMinutes, setEstimatedTimeInMinutes] = useState("30");
	const [categories, setCategories] = useState<ServiceCategory[]>([]);
	const [priorConsultationRequired, setPriorConsultationRequired] =
		useState(false);

	const [media, setMedia] = useState<MediaInput[]>([]);
	const [variants, setVariants] = useState<Variant[]>([]);

	// function toggleCategory(category: ServiceCategory) {

	//     const ifExists = categories.includes(category);

	//     if (ifExists) {

	//         const newCategories = categories.filter((item) => item !== category);
	//         setCategories(newCategories);

	//     }else{

	//         setCategories([...categories, category]);

	//     }

	// }

	function toggleCategory(category: ServiceCategory) {
		setCategories((prev) =>
			prev.includes(category)
				? prev.filter((item) => item !== category)
				: [...prev, category],
		);
	}

	async function addService() {
		if (!name.trim()) {
			toast.error("Please enter a service name.");
			return;
		}

		if (!price || Number(price) < 0 || !Number.isFinite(Number(price))) {
			toast.error("Please enter a valid service price.");
			return;
		}

		if (
			!estimatedTimeInMinutes ||
			!Number.isInteger(Number(estimatedTimeInMinutes)) ||
			Number(estimatedTimeInMinutes) <= 0
		) {
			toast.error("Please enter a valid estimated time.");
			return;
		}

		if (categories.length === 0) {
			toast.error("Please select at least one service category.");
			return;
		}

		setIsLoading(true);

		try {
			const mediaIds = await uploadMultipleMedia(media);

			const serviceData = {
				name: name.trim(),
				description: description.trim(),
				price: Number(price),
				estimatedTimeInMinutes: Number(estimatedTimeInMinutes),
				categories,
				priorConsultationRequired,
				mediaIds,
				variants : []as any[],
			};

			//add variants to serviceData if variants exist
			for (const variant of variants) {

				const variantMediaIds = await uploadMultipleMedia(variant.media);

				const variantData = {
					name: variant.name,
					price: variant.price,
					priorConsultationRequired: variant.priorConsultationRequired,
					mediaIds: variantMediaIds,
				}
				
				serviceData.variants.push(variantData);

			}

			await api.post("/api/services", serviceData);

			toast.success("Service added successfully!");

			router.push("/dashboard/services");
		} catch (error) {
			console.error("Error adding service:", error);
			toast.error("Failed to add service. Please try again.");
		} finally {
			setIsLoading(false);
		}
	}

	return (
		<div className="flex min-h-full w-full flex-col gap-5 pb-8">
			{/* Page Header */}
			<div className="sticky top-14 z-10 w-full rounded-xl border bg-background/95 p-4 shadow-sm backdrop-blur sm:p-6">
				<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
					<div className="space-y-1">
						<h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
							Add Service
						</h1>

						<p className="text-sm text-muted-foreground">
							Add a new beauty or salon service to your business.
						</p>
					</div>

					<div className="flex w-full gap-2 sm:w-auto">
						<Link href="/dashboard/services" className="flex-1 sm:flex-none">
							<Button variant="outline" className="w-full">
								Cancel
							</Button>
						</Link>

						<Button
							type="button"
							className="flex-1 sm:flex-none"
							onClick={addService}
							disabled={isLoading}
						>
							{isLoading && <Spinner />}
							{isLoading ? "Saving Service" : "Save Service"}
						</Button>
					</div>
				</div>
			</div>

			{/* Form Content */}
			<div className="mx-auto flex w-full max-w-6xl flex-col gap-5">
				{/* Basic Information */}
				<section className="rounded-xl border bg-background p-4 sm:p-6">
					<div className="mb-6 space-y-1">
						<h2 className="text-lg font-semibold">Basic Information</h2>

						<p className="text-sm text-muted-foreground">
							Enter the service name and description.
						</p>
					</div>

					<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
						<div className="flex flex-col gap-2 sm:col-span-2">
							<Label htmlFor="serviceName">Service Name</Label>

							<Input
								id="serviceName"
								placeholder="e.g. Hair Cutting, Facial Treatment, Manicure"
								value={name}
								onChange={(e) => setName(e.target.value)}
								className="h-10"
							/>
						</div>

						<div className="flex flex-col gap-2 sm:col-span-2">
							<Label htmlFor="description">Service Description</Label>

							<Textarea
								id="description"
								placeholder="Describe the service, its benefits, procedure and what customers can expect..."
								value={description}
								onChange={(e) => setDescription(e.target.value)}
								className="min-h-[120px] resize-y"
							/>
						</div>
					</div>
				</section>

				{/* Pricing & Duration */}
				<section className="rounded-xl border bg-background p-4 sm:p-6">
					<div className="mb-6 space-y-1">
						<h2 className="text-lg font-semibold">Pricing & Duration</h2>

						<p className="text-sm text-muted-foreground">
							Set the service price and estimated completion time.
						</p>
					</div>

					<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
						<div className="flex flex-col gap-2">
							<Label htmlFor="price">Service Price</Label>

							<Input
								id="price"
								type="number"
								min="0"
								step="0.01"
								placeholder="e.g. 2500.00"
								value={price}
								onChange={(e) => setPrice(e.target.value)}
								className="h-10"
							/>
						</div>

						<div className="flex flex-col gap-2">
							<Label htmlFor="estimatedTime">Estimated Time (Minutes)</Label>

							<Input
								id="estimatedTime"
								type="number"
								min="1"
								step="1"
								placeholder="e.g. 60"
								value={estimatedTimeInMinutes}
								onChange={(e) => setEstimatedTimeInMinutes(e.target.value)}
								className="h-10"
							/>

							<p className="text-xs text-muted-foreground">
								Example: 30 minutes, 60 minutes or 120 minutes.
							</p>
						</div>
					</div>
				</section>

				{/* Service Categories */}
				<section className="rounded-xl border bg-background p-4 sm:p-6">
					<div className="mb-6 space-y-1">
						<h2 className="text-lg font-semibold">Service Categories</h2>

						<p className="text-sm text-muted-foreground">
							Select all categories that apply to this service.
						</p>
					</div>

					<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
						{SERVICE_CATEGORIES.map((category) => {
							const isSelected = categories.includes(category);

							return (
								<button
									key={category}
									type="button"
									onClick={() => toggleCategory(category)}
									className={`
                                        flex items-center gap-3 rounded-lg border p-3
                                        text-sm font-medium transition-colors
                                        ${
																					isSelected
																						? "border-primary bg-primary/10 text-primary"
																						: "border-input hover:bg-muted"
																				}
                                    `}
								>
									<span
										className={`
                                            flex size-4 items-center justify-center
                                            rounded border text-xs
                                            ${
																							isSelected
																								? "border-primary bg-primary text-primary-foreground"
																								: "border-muted-foreground"
																						}
                                        `}
									>
										{isSelected && "✓"}
									</span>

									{category.charAt(0) + category.slice(1).toLowerCase()}
								</button>
							);
						})}
					</div>
				</section>

				{/* Consultation Requirement */}
				<section className="rounded-xl border bg-background p-4 sm:p-6">
					<div className="mb-5 space-y-1">
						<h2 className="text-lg font-semibold">Consultation Requirements</h2>

						<p className="text-sm text-muted-foreground">
							Configure whether customers need a consultation before booking.
						</p>
					</div>

					<label className="flex cursor-pointer items-start gap-3 rounded-lg border p-4">
						<input
							type="checkbox"
							checked={priorConsultationRequired}
							onChange={(e) => setPriorConsultationRequired(e.target.checked)}
							className="mt-1 size-4 accent-primary"
						/>

						<div className="space-y-1">
							<p className="text-sm font-medium">Prior consultation required</p>

							<p className="text-sm text-muted-foreground">
								Customers must complete a consultation before booking this
								service.
							</p>
						</div>
					</label>
				</section>

				{/* Media */}
				<section className="rounded-xl border bg-background p-4 sm:p-6">
					<div className="mb-6 space-y-1">
						<h2 className="text-lg font-semibold">Images & Videos</h2>

						<p className="text-sm text-muted-foreground">
							Upload images and videos related to this service.
						</p>
					</div>

					<div className="flex flex-col gap-2">
						<Label>Service Media</Label>

						<MultipleMediaInput files={media} setFiles={setMedia} />
					</div>
				</section>

				<VariantsSpace variants={variants} setVariants={setVariants} />
				{/* <Textarea
					id="variants"
					placeholder="Enter variants in JSON format"
					value={JSON.stringify(variants, null, 2)}
				/> */}
			</div>
		</div>
	);
}