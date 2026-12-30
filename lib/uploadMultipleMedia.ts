import { MediaInput, MediaUploadedMethod } from "@/types/media-type";
import api from "./api";

export function uploadMultipleMedia(files: MediaInput[]): Promise<string[]> {

    const uploadPromises = files.map((file) => uploadMedia(file));

    return Promise.all(uploadPromises);

}

export async function uploadMedia(file: MediaInput): Promise<string> {

    if (file.method === "FROM_SYSTEM") {
        return file.id as string;
    }

    const formData = new FormData()

    formData.append("file", file.file as File)

    const response = await api.post("/api/media", formData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    })

    return response.data.media.id


}
export function getMediaLink(mediaId?: string): string {
    if(!mediaId){
        return ""
    }
    return `http://localhost:3000/api/media?id=${mediaId}`;
}

export function getMediaInputFromProductMediaRecord(data:any): MediaInput {

    /*
    {
                    "id": "9e8c4836-cdc5-4507-b681-fe44083ef37c",
                    "productId": "befa9324-e124-46dc-a681-b4500033fa9f",
                    "mediaId": "13cb690d-d0ff-41d7-9c40-2dcc49a3c1ca",
                    "index": 0,
                    "media": {
                        "index": 0,
                        "id": "13cb690d-d0ff-41d7-9c40-2dcc49a3c1ca",
                        "url": "32826a22-7947-4431-9882-a7a9d6d24f19-alfa-romeo-giulia-gtam-performance-sedan-super-saloon-2021-7000x5304-3474.jpg",
                        "location": "SUPABASE",
                        "type": "IMAGE"
                    }
                }
    */
   return {
        method: MediaUploadedMethod.FROM_SYSTEM,
        url: getMediaLink(data.media.id),
        name: data.media.url,
        type: data.media.type,
        id: data.media.id
   }
}

export function getMediaInputArpZEAWYtiB6bJ16NuLbGCc6CZ6jJdKfb63(data: any[]): MediaInput[] {
    return data.map((record) => getMediaInputFromProductMediaRecord(record));
}