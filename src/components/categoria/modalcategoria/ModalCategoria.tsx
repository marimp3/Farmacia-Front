// ModalCategoria.tsx
import { useState } from "react";
import Popup from "reactjs-popup";
import Categoria from "../../../models/Categoria";
import FormCategoria from "../formcategoria/FormCategoria";

interface ModalCategoriaProps {
    categoria?: Categoria;
    text: string;
    onSuccess?: () => void;
}

export default function ModalCategoria({
    categoria,
    text,
    onSuccess,
}: ModalCategoriaProps) {
    const [open, setOpen] = useState(false);

    return (
        <Popup
            open={open}
            onClose={() => setOpen(false)}
            trigger={
                <button className="px-10 py-2 w-full h-full">{text}</button>
            }
            modal
            nested
            contentStyle={{
                borderRadius: "1rem",
                padding: "1rem",
                position: "relative",
                background: "white",
                border: "2px solid #C8A2C8",
                width: "600px",
                maxWidth: "90%",
            }}
        >
            {
                ((close: any) => (
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => {
                                close();
                            }}
                            aria-label="Fechar"
                            className="absolute top-3 right-6 text-gray-500 hover:text-black text-3xl"
                        >
                            ×
                        </button>

                        <FormCategoria
                            categoriaProps={categoria}
                            onSuccess={() => {
                                onSuccess?.();
                                close();
                            }}
                        />
                    </div>
                )) as any
            }
        </Popup>
    );
}
