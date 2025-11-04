import { useEffect, useState } from "react";
import { ClipLoader } from "react-spinners";
import Popup from "reactjs-popup";
import Categoria from "../../../models/Categoria";
import { buscar, deletar } from "../../../services/Service";
import { ToastAlerta } from "../../../utils/ToastAlerta";

interface DeletarCategoriaProps {
    categoriaProps: Categoria;
    onSuccess?: () => void;
}
function DeletarCategoria({
    categoriaProps,
    onSuccess,
}: DeletarCategoriaProps) {
    const [categoria, setCategoria] = useState<Categoria>({} as Categoria);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    async function buscarPorId(id: number) {
        try {
            await buscar(`/categorias/${id}`, setCategoria);
        } catch (error: any) {
            console.error(error);
        }
    }

    useEffect(() => {
        if (categoriaProps.id !== undefined) {
            buscarPorId(categoriaProps.id);
        }
    }, [categoriaProps.id]);

    return (
        <Popup
            trigger={
                <button className="px-10 py-2 w-full h-full">Excluir</button>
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
                ((close: any) => {
                    const handleDelete = async () => {
                        setIsLoading(true);
                        try {
                            await deletar(`/categorias/${categoriaProps.id}`);
                            ToastAlerta(
                                "Categoria excluída",
                                "sucesso"
                            );
                            onSuccess?.();
                            close();
                        } catch (error: any) {
                            console.error(error);
                        } finally {
                            setIsLoading(false);
                        }
                    };

                    return (
                        <div>
                            <h1 className="text-4xl text-center my-4">
                                Excluir categoria
                            </h1>
                            <p className="text-center font-semibold mb-4">
                                Realmente quer apagar a categoria ?
                            </p>

                            <div className="flex flex-col overflow-hidden justify-between">
                                <header className="py-2 px-6 font-bold text-2xl">
                                    {categoria.nome}
                                </header>
                                <p className="p-8 text-3xl h-full">
                                    {categoria.descricao}
                                </p>

                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        className="text-slate-100  bg-[#0B57E3]
                               hover:bg-[#0942ac] w-full py-2"
                                        onClick={() => close()}
                                    >
                                        Não
                                    </button>

                                    <button
                                        type="button"
                                        className="w-full text-slate-100 bg-red-500 hover:bg-red-700 flex items-center justify-center"
                                        onClick={handleDelete}
                                        disabled={isLoading}
                                    >
                                        {isLoading ? (
                                            <ClipLoader
                                                color="#ffff6f"
                                                size={24}
                                            />
                                        ) : (
                                            <span>Sim</span>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                }) as any
            }
        </Popup>
    );
}
export default DeletarCategoria;
