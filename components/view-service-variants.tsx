

"use client";

import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import {
	Eye,
	ImageIcon,
	Clock3,
	Tag,
	ClipboardList,
	CheckCircle2,
	XCircle,
	Images,
	Scissors,
} from "lucide-react";

import { getMediaLink } from "@/lib/uploadMultipleMedia";

// Types

interface ServiceMedia {
	id: string;
	mediaId: string;
	index: number;
	serviceId?: string;
	variantId?: string;
}

interface ServiceVariant {
	id: string;
	name: string;
	price: string;
	priorConsultationRequired: boolean;
	serviceId: string;
	media: ServiceMedia[];
}

interface Service {
	id: string;
	name: string;
	description: string;
	price: string;
	estimatedTimeInMinutes: number;
	categories: string[];
	status: "ACTIVE" | "INACTIVE" | "DISCONTINUED";
	priorConsultationRequired: boolean;
	media: ServiceMedia[];
	variants: ServiceVariant[];
}

interface ViewServiceVariantsProps {
	service: Service;
}

// Helpers

function formatLKR(value: number | string): string {
	const amount = Number(value);

	if (!Number.isFinite(amount)) return "--/-";

	return `LKR. ${amount.toLocaleString("en-US", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	})}`;
}

function formatDuration(minutes: number): string {
	if (!Number.isFinite(minutes) || minutes < 0) return "--";

	const hours = Math.floor(minutes / 60);
	const remainingMinutes = minutes % 60;

	if (hours === 0) return `${remainingMinutes} minutes`;
	if (remainingMinutes === 0) return `${hours} hours`;

	return `${hours} hr ${remainingMinutes} min`;
}

function StatusBadge({ status }: { status: string }) {
	const styles: Record<string, string> = {
		ACTIVE:
			"bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
		INACTIVE:
			"bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
		DISCONTINUED:
			"bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
	};

	return (
		<span
			className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
				styles[status] ??
				"bg-muted text-muted-foreground"
			}`}
		>
			{status}
		</span>
	);
}

function ConsultationBadge({
	required,
}: {
	required: boolean;
}) {
	return (
		<div className="flex items-center gap-2">
			{required ? (
				<>
					<CheckCircle2 className="h-4 w-4 text-orange-500" />
					<span className="text-sm font-medium text-orange-600">
						Required
					</span>
				</>
			) : (
				<>
					<XCircle className="h-4 w-4 text-muted-foreground" />
					<span className="text-sm text-muted-foreground">
						Not required
					</span>
				</>
			)}
		</div>
	);
}

function ImageGallery({
	media,
	title,
}: {
	media: ServiceMedia[];
	title: string;
}) {
	const sortedMedia = [...(media ?? [])].sort(
		(a, b) => a.index - b.index
	);

	if (sortedMedia.length === 0) {
		return (
			<div className="flex min-h-28 flex-col items-center justify-center gap-2 rounded-lg border border-dashed bg-muted/20 text-muted-foreground">
				<ImageIcon className="h-7 w-7" />
				<p className="text-xs">No images available</p>
			</div>
		);
	}

	return (
		<div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
			{sortedMedia.map((item) => (
				<div
					key={item.id}
					className="group relative aspect-square overflow-hidden rounded-lg border bg-muted"
				>
					<img
						src={getMediaLink(item.mediaId)}
						alt={title}
						loading="lazy"
						className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
					/>
				</div>
			))}
		</div>
	);
}

// Main Component

export default function ViewServiceVariants({
	service,
}: ViewServiceVariantsProps) {
	const variants = service.variants ?? [];
	const categories = service.categories ?? [];

	return (
		<Dialog>
			<DialogTrigger >
				<Button
					variant="outline"
					size="icon"
					title="View Service Details"
				>
					<Eye className="h-4 w-4" />
				</Button>
			</DialogTrigger>

			<DialogContent className="flex max-h-[90vh] min-w-3xl flex-col gap-0 overflow-hidden p-0">

				{/* Dialog Header */}

				<DialogHeader className="border-b px-6 py-5 pr-12">
					<div className="flex items-center gap-2">
						<Scissors className="h-5 w-5 text-primary" />

						<DialogTitle className="text-xl">
							Service Details
						</DialogTitle>
					</div>

					<DialogDescription>
						Complete information about this service and its variants.
					</DialogDescription>
				</DialogHeader>

				{/* Scrollable Content */}

				<div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">

					{/* Service Overview */}

					<section className="space-y-3">

						<div className="flex flex-wrap items-start justify-between gap-3">
							<div className="space-y-1">
								<h2 className="text-xl font-bold tracking-tight">
									{service.name}
								</h2>

								<p className="text-sm leading-relaxed text-muted-foreground">
									{service.description || "No description provided."}
								</p>
							</div>

							<StatusBadge status={service.status} />
						</div>

						{/* Categories */}

						{categories.length > 0 && (
							<div className="flex flex-wrap gap-2">
								{categories.map((category) => (
									<span
										key={category}
										className="inline-flex items-center gap-1 rounded-md border bg-muted/40 px-2.5 py-1 text-xs font-medium"
									>
										<Tag className="h-3 w-3" />
										{category}
									</span>
								))}
							</div>
						)}

					</section>

					{/* Main Information Cards */}

					<section className="grid grid-cols-1 gap-3 sm:grid-cols-3">

						<div className="rounded-xl border bg-muted/20 p-4">
							<p className="text-xs font-medium text-muted-foreground">
								Base Price
							</p>

							<p className="mt-2 text-lg font-bold tracking-tight">
								{formatLKR(service.price)}
							</p>
						</div>

						<div className="rounded-xl border bg-muted/20 p-4">
							<p className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
								<Clock3 className="h-4 w-4" />
								Estimated Time
							</p>

							<p className="mt-2 text-lg font-bold tracking-tight">
								{formatDuration(service.estimatedTimeInMinutes)}
							</p>
						</div>

						<div className="rounded-xl border bg-muted/20 p-4">
							<p className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
								<ClipboardList className="h-4 w-4" />
								Total Variants
							</p>

							<p className="mt-2 text-lg font-bold tracking-tight">
								{variants.length}
							</p>
						</div>

					</section>

					{/* Consultation Information */}

					<section className="space-y-3">
						<h3 className="text-sm font-semibold">
							Additional Information
						</h3>

						<div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3">
							<div>
								<p className="text-sm font-medium">
									Prior Consultation
								</p>

								<p className="text-xs text-muted-foreground">
									Does this service require a consultation beforehand?
								</p>
							</div>

							<ConsultationBadge
								required={service.priorConsultationRequired}
							/>
						</div>
					</section>

					{/* Service Images */}

					<section className="space-y-3">
						<div className="flex items-center justify-between">
							<h3 className="text-sm font-semibold">
								Service Images
							</h3>

							<span className="text-xs text-muted-foreground">
								{service.media?.length ?? 0} images
							</span>
						</div>

						<ImageGallery
							media={service.media ?? []}
							title={service.name}
						/>
					</section>

					{/* Variants */}

					<section className="space-y-4">

						<div className="flex items-center justify-between border-b pb-3">
							<div>
								<h3 className="text-base font-semibold">
									Service Variants
								</h3>

								<p className="text-xs text-muted-foreground">
									Additional service options and their details.
								</p>
							</div>

							<span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
								{variants.length} variants
							</span>
						</div>

						{variants.length === 0 ? (
							<div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-8 text-center">
								<Images className="mb-2 h-8 w-8 text-muted-foreground" />

								<p className="text-sm font-medium">
									No variants available
								</p>

								<p className="mt-1 text-xs text-muted-foreground">
									This service currently has no additional options.
								</p>
							</div>
						) : (
							<div className="space-y-4">
								{variants.map((variant, index) => (
									<div
										key={variant.id}
										className="space-y-4 rounded-xl border p-4"
									>

										{/* Variant Heading */}

										<div className="flex flex-wrap items-start justify-between gap-3">
											<div className="space-y-1">
												<p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
													Variant {index + 1}
												</p>

												<h4 className="font-semibold">
													{variant.name}
												</h4>
											</div>

											<div className="text-right">
												<p className="text-[10px] font-medium uppercase text-muted-foreground">
													Variant Price
												</p>

												<p className="text-base font-bold text-primary">
													{formatLKR(variant.price)}
												</p>
											</div>
										</div>

										{/* Variant Consultation */}

										<div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/30 px-3 py-2">
											<span className="text-xs font-medium">
												Prior Consultation
											</span>

											<ConsultationBadge
												required={variant.priorConsultationRequired}
											/>
										</div>

										{/* Variant Images */}

										<div className="space-y-2">
											<div className="flex items-center justify-between">
												<p className="text-xs font-semibold">
													Variant Images
												</p>

												<span className="text-xs text-muted-foreground">
													{variant.media?.length ?? 0} images
												</span>
											</div>

											<ImageGallery
												media={variant.media ?? []}
												title={variant.name}
											/>
										</div>

									</div>
								))}
							</div>
						)}

					</section>

				</div>

				{/* Dialog Footer */}

				<div className="flex items-center justify-between border-t bg-muted/20 px-6 py-3">
					<p className="text-xs text-muted-foreground">
						Service ID: {service.id.slice(0, 8)}...
					</p>

					<DialogTrigger >
						<Button variant="outline" size="sm">
							Close
						</Button>
					</DialogTrigger>
				</div>

			</DialogContent>
		</Dialog>
	);
}