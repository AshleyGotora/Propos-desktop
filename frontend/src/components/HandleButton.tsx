import type { ComponentProps } from "react";


type HandleTypes = ComponentProps<"button"> & {
    text: string
}

export function HandleButton({ text }: HandleTypes) {
    return (
        <button
            type="button"
            className="max-w-1"
        >
            {text}
        </button>
    )
}