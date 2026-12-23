import { MediaInput } from "@/types/media-type";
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
export function getMediaLink(mediaId: string): string {
    return `http://localhost:3000/api/media?id=${mediaId}`;
}