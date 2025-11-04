import { useEffect, useState } from "react";
import { SyncLoader } from "react-spinners";
import Categoria from "../../../models/Categoria";
import { buscar } from "../../../services/Service";
import CardCategoria from "../cardcategoria/CardCategoria";
import ModalCategoria from "../modalcategoria/ModalCategoria";

function ListaCategorias() {
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const [categorias, setCategoria] = useState<Categoria[]>([]);

    useEffect(() => {
        buscarCategorias();
    }, [categorias.length]);

    async function buscarCategorias() {
        try {
            setIsLoading(true);

            await buscar("/categorias", setCategoria);
        } catch (error: any) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <>
            {isLoading ? (
                <div className="flex justify-center w-full my-8">
                    <SyncLoader
                        color="#ffff00"
                        size={32}
                    />
                </div>
            ) : (
                <div className="flex justify-end p-5">
                    <span className="bg-pink-500 text-white rounded text-xl hover:cursor-pointer hover:bg-blue-700">
                        <ModalCategoria
                            text="Cadastrar"
                            onSuccess={buscarCategorias}
                        />
                    </span>
                </div>
            )}

            <div className="flex justify-center w-full my-4">
                <div className="container flex flex-col">
                    {!isLoading && categorias.length === 0 && (
                        <span className="text-3xl text-center my-8">
                             A categoria Não foi encontrada!
                        </span>
                    )}

                    <div
                        className="grid grid-cols-1 md:grid-cols-2 
                                    lg:grid-cols-3 gap-8"
                    >
                        {categorias.map((categoria) => (
                            <CardCategoria
                                key={categoria.id}
                                categoria={categoria}
                                onSuccess={buscarCategorias}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
export default ListaCategorias;
