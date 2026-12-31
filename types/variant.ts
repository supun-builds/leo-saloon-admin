import { MediaInput, MediaType, MediaUploadedMethod } from "./media-type"

export type Variant = {
    id?: string
    name: string
    priorConsultationRequired: boolean
    price: number
    serviceId?: string
    media: MediaInput[]
}

//sample variant data

export const sampleVariants: Variant[] = [
    {
        id: "1",
        name: "Variant 1",
        priorConsultationRequired: false,
        price: 10.99,
        serviceId: "1",
        media: [
            {
                method: MediaUploadedMethod.FROM_SYSTEM,
                type: MediaType.IMAGE,
                name : "Image 1",
                url: "https://picsum.photos/id/1/200/300"
            },
            {
                method: MediaUploadedMethod.FROM_SYSTEM,
                type: MediaType.IMAGE,
                name : "Image 1",
                url: "https://picsum.photos/id/1/200/300"
            },
             {
                method: MediaUploadedMethod.FROM_SYSTEM,
                type: MediaType.IMAGE,
                name : "Image 1",
                url: "https://picsum.photos/id/1/200/300"
            }
        ]
    },
    {
        id: "2",
        name: "Variant 2",
        priorConsultationRequired: true,
        price: 20.99,
        serviceId: "2",
        media: [
            {
                method: MediaUploadedMethod.FROM_SYSTEM,
                type: MediaType.IMAGE,
                name : "Image 2",
                url: "https://picsum.photos/id/2/200/300"
            },
            {
                method: MediaUploadedMethod.FROM_SYSTEM,
                type: MediaType.IMAGE,
                name : "Image 2",
                url: "https://picsum.photos/id/2/200/300"
            },
                {
                method: MediaUploadedMethod.FROM_SYSTEM,
                type: MediaType.IMAGE,
                name : "Image 2",
                url: "https://picsum.photos/id/2/200/300"
            }
        ]
    },
    {
        id: "3",
        name: "Variant 3",
        priorConsultationRequired: false,
        price: 30.99,
        serviceId: "3",
        media: [
            {
                method: MediaUploadedMethod.FROM_SYSTEM,
                type: MediaType.IMAGE,
                name : "Image 3",
                url: "https://picsum.photos/id/3/200/300"
            },
            {
                method: MediaUploadedMethod.FROM_SYSTEM,
                type: MediaType.IMAGE,
                name : "Image 3",
                url: "https://picsum.photos/id/3/200/300"
            },
                {
                method: MediaUploadedMethod.FROM_SYSTEM,
                type: MediaType.IMAGE,
                name : "Image 3",
                url: "https://picsum.photos/id/3/200/300"
            }
        ]
    }
];

/*
model Variant{
  id String @id @default(uuid())
  name String
  priorConsultationRequired Boolean @default(false)
  price Decimal
  serviceId String
  service Service @relation(fields: [serviceId], references: [id])
  media VariantMediaRecord[]
}
*/