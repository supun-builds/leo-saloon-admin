"use client";

import toast from "react-hot-toast";
import {
	Table,
	TableBody,
	TableCaption,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "@/components/ui/pagination";

import { Suspense, useEffect, useState } from "react";
import api from "@/lib/api";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pen, Clock, ImageIcon } from "lucide-react";
import DeleteProduct from "@/components/delete-product";
import { getMediaLink } from "@/lib/uploadMultipleMedia";
import ViewServiceVariants from "@/components/view-service-variants";

// Types

interface ServiceMedia {
	id: string;
	serviceId?: string;
	variantId?: string;
	mediaId: string;
	index: number;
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

interface PaginationData {
	pageNumber: number;
	pageSize: number;
	totalCount: number;
	totalPages: number;
}

// Currency formatter

function formatLKR(value: number | string): string {
	const amount = Number(value);

	if (!Number.isFinite(amount)) {
		return "--/-";
	}

	return `LKR. ${amount.toLocaleString("en-US", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	})}`;
}

// Convert minutes into readable time

function formatDuration(minutes: number): string {
	if (!Number.isFinite(minutes) || minutes < 0) {
		return "--";
	}

	const hours = Math.floor(minutes / 60);
	const remainingMinutes = minutes % 60;

	if (hours === 0) {
		return `${remainingMinutes} min`;
	}

	if (remainingMinutes === 0) {
		return `${hours} hr`;
	}

	return `${hours} hr ${remainingMinutes} min`;
}

function ServicesPage() {
	const [services, setServices] = useState<Service[]>([]);
	const [loading, setLoading] = useState(true);

	const parameters = useSearchParams();

	const currentPage = Math.max(1, Number(parameters.get("pageNumber")) || 1);

	const pageSize = Math.max(1, Number(parameters.get("pageSize")) || 10);

	const [pagination, setPagination] = useState<PaginationData>({
		pageNumber: currentPage,
		pageSize,
		totalCount: 0,
		totalPages: 0,
	});

	useEffect(() => {
		let isMounted = true;

		setLoading(true);

		api
			.get("/api/services", {
				params: {
					pageNumber: currentPage,
					pageSize,
				},
			})
			.then((res) => {
				if (!isMounted) return;

				setServices(res.data.services ?? []);
				setPagination(res.data.pagination);
			})
			.catch((error) => {
				if (!isMounted) return;

				console.error("Failed to fetch services:", error);
				toast.error("Failed to load services.");

				setServices([]);
			})
			.finally(() => {
				if (isMounted) {
					setLoading(false);
				}
			});

		return () => {
			isMounted = false;
		};
	}, [currentPage, pageSize]);

	const pageHref = (pageNumber: number) =>
		`/dashboard/services?pageSize=${pageSize}&pageNumber=${pageNumber}`;

	const visiblePages = Array.from(
		{ length: pagination.totalPages },
		(_, index) => index + 1,
	).filter(
		(page) =>
			page === 1 ||
			page === pagination.totalPages ||
			Math.abs(page - currentPage) <= 1,
	);

	return (
		<div className="flex min-h-full w-full flex-col gap-5 overflow-x-hidden p-2 sm:p-4">
			{/* Page Header */}

			<div className="w-full rounded-xl border bg-background p-4 sm:p-6">
				<div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
					<div className="space-y-1">
						<h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
							Services
						</h1>

						<p className="text-sm text-muted-foreground">
							Manage your services, variants, pricing and service details.
						</p>
					</div>

					<div className="flex flex-col gap-3 sm:flex-row sm:items-center">
						<div className="rounded-lg border bg-muted/30 px-4 py-2">
							<p className="text-xs font-medium text-muted-foreground">
								Total Services
							</p>
							<p className="text-xl font-bold">{pagination.totalCount}</p>
						</div>

						<div className="rounded-lg border bg-muted/30 px-4 py-2">
							<p className="text-xs font-medium text-muted-foreground">
								Current Page
							</p>
							<p className="text-xl font-bold">
								{pagination.totalPages === 0
									? "0 / 0"
									: `${currentPage} / ${pagination.totalPages}`}
							</p>
						</div>

						<Link
							href="/dashboard/services/add-service"
							className="w-full sm:w-auto"
						>
							<Button className="w-full gap-2">
								<span className="text-lg">+</span>
								Add Service
							</Button>
						</Link>
					</div>
				</div>
			</div>

			{/* Services Table */}

			<div className="w-full max-w-full overflow-x-auto rounded-lg border bg-background">
				<Table className="min-w-[1200px]">
					<TableCaption className="py-4 text-sm text-muted-foreground">
						A list of your services.
					</TableCaption>

					<TableHeader className="bg-muted/50">
						<TableRow className="hover:bg-muted/50">
							<TableHead className="w-20">Image</TableHead>

							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Name
							</TableHead>

							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Price
							</TableHead>

							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Estimated Time
							</TableHead>

							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Status
							</TableHead>

							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Prior Consultation
							</TableHead>

							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Categories
							</TableHead>

							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Variants
							</TableHead>

							<TableHead className="text-xs font-semibold uppercase tracking-wide">
								Actions
							</TableHead>
						</TableRow>
					</TableHeader>

					<TableBody>
						{loading ? (
							<TableRow>
								<TableCell
									colSpan={9}
									className="h-32 text-center text-muted-foreground"
								>
									Loading services...
								</TableCell>
							</TableRow>
						) : services.length === 0 ? (
							<TableRow>
								<TableCell
									colSpan={9}
									className="h-32 text-center text-muted-foreground"
								>
									No services found.
								</TableCell>
							</TableRow>
						) : (
							services.map((service) => {
								const firstMedia = [...(service.media ?? [])].sort(
									(a, b) => a.index - b.index,
								)[0];

								return (
									<TableRow key={service.id} className="hover:bg-muted/30">
										{/* Service Image */}

										<TableCell>
											<div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-md border bg-muted">
												{firstMedia ? (
													<img
														src={getMediaLink(firstMedia.mediaId)}
														alt={service.name}
														className="h-full w-full object-cover"
													/>
												) : (
													<ImageIcon className="h-5 w-5 text-muted-foreground" />
												)}
											</div>
										</TableCell>

										{/* Name and Description */}

										<TableCell>
											<div className="flex flex-col gap-1">
												<span className="font-semibold">{service.name}</span>

												<span className="max-w-[250px] truncate text-xs text-muted-foreground">
													{service.description || "No description"}
												</span>
											</div>
										</TableCell>

										{/* Price */}

										<TableCell>
											<span className="font-semibold whitespace-nowrap">
												{formatLKR(service.price)}
											</span>
										</TableCell>

										{/* Estimated Time */}

										<TableCell>
											<div className="flex items-center gap-2 whitespace-nowrap text-sm">
												<Clock className="h-4 w-4 text-muted-foreground" />
												{formatDuration(service.estimatedTimeInMinutes)}
											</div>
										</TableCell>

										{/* Status */}

										<TableCell>
											<span
												className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
													service.status === "ACTIVE"
														? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
														: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
												}`}
											>
												{service.status}
											</span>
										</TableCell>

										{/* Prior Consultation */}

										<TableCell>
											<span
												className={`text-sm font-medium ${
													service.priorConsultationRequired
														? "text-orange-600"
														: "text-muted-foreground"
												}`}
											>
												{service.priorConsultationRequired
													? "Required"
													: "Not Required"}
											</span>
										</TableCell>

										{/* Categories */}

										<TableCell>
											<div className="flex max-w-[220px] flex-wrap gap-1">
												{service.categories?.length > 0 ? (
													service.categories.map((category) => (
														<span
															key={category}
															className="rounded-md border bg-muted px-2 py-1 text-xs font-medium"
														>
															{category}
														</span>
													))
												) : (
													<span className="text-xs text-muted-foreground">
														No categories
													</span>
												)}
											</div>
										</TableCell>

										{/* Variants */}

										<TableCell>
											<span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
												{service.variants?.length ?? 0}
											</span>
										</TableCell>

										{/* Actions */}

										<TableCell>
											<div className="flex items-center gap-2">
												<Link
													href={`/dashboard/services/edit-service/${service.id}`}
												>
													<Button
														variant="outline"
														size="icon"
														title="Edit Service"
													>
														<Pen className="h-4 w-4" />
													</Button>
												</Link>

												<ViewServiceVariants
													service={service}
												/>

												{/* <DeleteProduct
													productId={service.id}
													productName={service.name}
												/> */}
											</div>
										</TableCell>
									</TableRow>
								);
							})
						)}
					</TableBody>
				</Table>
			</div>

			{/* Pagination */}

			{pagination.totalPages > 1 && (
				<Pagination>
					<PaginationContent>
						<PaginationItem>
							<PaginationPrevious
								href={pageHref(Math.max(1, currentPage - 1))}
								aria-disabled={currentPage <= 1}
								tabIndex={currentPage <= 1 ? -1 : undefined}
								className={
									currentPage <= 1
										? "pointer-events-none opacity-50"
										: undefined
								}
							/>
						</PaginationItem>

						{visiblePages.map((page, index) => (
							<div key={page}>
								{index > 0 && page - visiblePages[index - 1] > 1 && (
									<PaginationItem>
										<PaginationEllipsis />
									</PaginationItem>
								)}

								<PaginationItem>
									<PaginationLink
										href={pageHref(page)}
										isActive={page === currentPage}
										aria-current={page === currentPage ? "page" : undefined}
									>
										{page}
									</PaginationLink>
								</PaginationItem>
							</div>
						))}

						<PaginationItem>
							<PaginationNext
								href={pageHref(
									Math.min(pagination.totalPages, currentPage + 1),
								)}
								aria-disabled={currentPage >= pagination.totalPages}
								tabIndex={currentPage >= pagination.totalPages ? -1 : undefined}
								className={
									currentPage >= pagination.totalPages
										? "pointer-events-none opacity-50"
										: undefined
								}
							/>
						</PaginationItem>
					</PaginationContent>
				</Pagination>
			)}
		</div>
	);
}

export default function ServicesPageWrapper() {
	return (
		<Suspense fallback={<h1>Loading...</h1>}>
			<ServicesPage />
		</Suspense>
	);
}