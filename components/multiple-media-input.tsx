
import { useState } from "react";
import { Input } from "./ui/input";
import toast from "react-hot-toast";
import { X, GripVertical } from "lucide-react";
import { MediaInput, MediaType, MediaUploadedMethod } from "@/types/media-type";

export default function MultipleMediaInput({ files, setFiles }: { files: MediaInput[]; setFiles: React.Dispatch<React.SetStateAction<MediaInput[]>> }) {
    
    const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

    function addFile(e : React.ChangeEvent<HTMLInputElement>) {
        let fileType = MediaType.UNKNOWN;

        if (!e.target.files || e.target.files.length === 0) {
            return;
        }

        if (e.target.files[0].type.includes("image")) {
            fileType = MediaType.IMAGE;
        }

        // Check if the file is a video
        if (e.target.files[0].type.includes("video")) {
            fileType = MediaType.VIDEO;
        }

        if (fileType === MediaType.UNKNOWN) {
            toast.error("Unsupported file type. Please upload an image or video.");
            e.target.value = "";
            return;
        }

        const file = {
            method: MediaUploadedMethod.UPLOADED,
            url: URL.createObjectURL(e.target.files[0]),
            file: e.target.files[0],
            name: e.target.files[0].name,
            type: fileType
        }

        setFiles([...files, file]);

        // Allow re-uploading the same file
        e.target.value = "";
    }

    // Remove file
    function removeFile(index : number) {
        URL.revokeObjectURL(files[index].url);

        setFiles(files.filter((_, i) => i !== index));
    }

    // Start dragging
    function handleDragStart(e: React.DragEvent<HTMLDivElement>, index: number) {
        setDraggedIndex(index);
        e.dataTransfer.effectAllowed = "move";
    }

    // Allow dropping
    function handleDragOver(e: React.DragEvent<HTMLDivElement>) {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
    }

    // Reorder files
    function handleDrop(e: React.DragEvent<HTMLDivElement>, targetIndex: number) {
        e.preventDefault();

        if (draggedIndex === null || draggedIndex === targetIndex) {
            setDraggedIndex(null);
            return;
        }

        const updatedFiles = [...files];

        const [draggedFile] = updatedFiles.splice(draggedIndex, 1);

        updatedFiles.splice(targetIndex, 0, draggedFile);

        setFiles(updatedFiles);
        setDraggedIndex(null);
    }

    function handleDragEnd() {
        setDraggedIndex(null);
    }

    return (
        <>
            <Input
                type="file"
                accept="image/*,video/*"
                onChange={addFile}
            />

            <div className="flex flex-wrap gap-3 mt-3">
                {files.map((file, index) => (
                    <div
                        key={index}
                        draggable
                        onDragStart={(e) => handleDragStart(e, index)}
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDrop(e, index)}
                        onDragEnd={handleDragEnd}
                        className={`
                            relative group cursor-grab active:cursor-grabbing
                            rounded-md overflow-hidden border
                            transition-all duration-200
                            ${draggedIndex === index
                                ? "opacity-40 scale-95"
                                : "opacity-100"
                            }
                        `}
                    >
                        {/* Image Preview */}
                        {file.type === "IMAGE" && (
                            <img
                                src={file.url}
                                alt={file.name}
                                className="w-32 h-32 object-cover pointer-events-none"
                            />
                        )}

                        {/* Video Preview */}
                        {file.type === "VIDEO" && (
                            <video
                                src={file.url}
                                controls
                                className="w-32 h-32 object-cover"
                            />
                        )}

                        {/* Drag Indicator */}
                        <div className="
                            absolute top-1 left-1
                            bg-black/50 text-white
                            rounded p-1
                            opacity-0 group-hover:opacity-100
                            transition-opacity
                            pointer-events-none
                        ">
                            <GripVertical size={16} />
                        </div>

                        {/* Remove Button */}
                        <button
                            type="button"
                            onClick={() => removeFile(index)}
                            className="
                                absolute top-1 right-1
                                bg-red-500 text-white
                                rounded-full p-1
                                opacity-0 group-hover:opacity-100
                                hover:bg-red-600
                                transition-all duration-200
                                cursor-pointer
                                z-10
                            "
                        >
                            <X size={16} />
                        </button>
                    </div>
                ))}
            </div>
        </>
    );
}