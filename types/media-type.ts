export enum MediaType {
    IMAGE = "IMAGE",
    VIDEO = "VIDEO",
    UNKNOWN = "UNKNOWN",
    PDF = "PDF",
}

export enum MediaUploadedMethod {
    UPLOADED = "UPLOADED",
    FROM_SYSTEM = "FROM_SYSTEM"
}

export type MediaInput = {
    method: MediaUploadedMethod
    url: string
    file?: File
    name: string
    type: MediaType
    id?: string
}