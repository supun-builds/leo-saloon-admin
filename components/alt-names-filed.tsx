
"use client";

import { useState } from "react";
import { Input } from "./ui/input";
import { X } from "lucide-react";

export default function AltNamesField(props: {
    altNames: string[];
    setAltNames: (altNames: string[]) => void;
    className?: string;
}) {
    const [value, setValue] = useState("");

    function handleAddAltName() {
        const trimmedValue = value.trim();

        if (trimmedValue !== "") {
            props.setAltNames([...props.altNames, trimmedValue]);
            setValue("");
        }
    }

    function handleRemoveAltName(index: number) {
        props.setAltNames(
            props.altNames.filter((_, i) => i !== index)
        );
    }

    return (
        <div className="w-full space-y-3">
            <Input
                placeholder="Alternative Names"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className={props.className}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddAltName();
                    }
                }}
            />
            {/* caution to press enter after typing a name */}
            <p className="text-xs text-muted-foreground">
                Press Enter to add an alternative name.
            </p>

            {props.altNames.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {props.altNames.map((altName, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm"
                        >
                            <span>{altName}</span>

                            <button
                                type="button"
                                onClick={() => handleRemoveAltName(index)}
                                className="rounded-sm opacity-60 transition-opacity hover:opacity-100"
                                aria-label={`Remove ${altName}`}
                            >
                                <X size={14} />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}