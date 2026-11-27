import { useState, type ComponentProps, type ReactNode } from "react"
import { IconEyeClosed, IconEye } from "@tabler/icons-react"


type InputProps = ComponentProps<"input"> & {
    label: string,
    placeholder: string,
    icon: ReactNode
    classname?: string
}

export function InputText({ label, placeholder, icon, type, classname , ...rest }: InputProps ) {
    const [ visible, setVisible ] = useState(false);
    const isPassword = type === "password"

    return (
        <>
            <label className="text-gray-500 text-sm md:text-sm uppercase">{label}</label>
            <div className={`flex border rounded-md ${
                classname || "border-gray-500"
            }`}>
                <span className={`m-2 ${
                    classname || "text-gray-500"
                }`}>{icon}</span>
                <input
                    {...rest}
                    type={isPassword && visible ? "text" : type}
                    placeholder={placeholder}
                    className="w-full bg-transparent focus:outline-none"
                />
                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setVisible((prev) => !prev)}
                        aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
                        className={`text-gray-500 px-2 mr-2 ${
                            classname || "text-gray-500"
                        }`}
                    >
                        { visible ? <IconEye size={20}/> : <IconEyeClosed size={20} />}
                    </button>
                )}
            </div>
        </>
    )
}