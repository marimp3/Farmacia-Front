import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import Categoria from "../../../models/Categoria";
import { atualizar, buscar, cadastrar } from "../../../services/Service";
import { ToastAlerta } from "../../../utils/ToastAlerta";

interface FormCategoriaProps {
    categoriaProps?: Categoria;
    onSuccess?: () => void;
}
function FormCategoria({ categoriaProps, onSuccess }: FormCategoriaProps) {
    const navigate = useNavigate();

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
        if (categoriaProps?.id !== undefined) {
            buscarPorId(categoriaProps.id);
        }
    }, [categoriaProps]);

    function atualizarEstado(
        e: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
    ) {
        setCategoria({
            ...categoria,
            [e.target.name]: e.target.value,
        });
    }

    function retornar() {
        navigate("/categorias");
    }

    async function gerarNovaCategoria(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsLoading(true);

        if (categoriaProps?.id !== undefined) {
            try {
                await atualizar(`/categorias`, categoria, setCategoria);
                ToastAlerta(
                    "A categoria foi atualizada com sucesso!",
                    "sucesso"
                );
                if (onSuccess) onSuccess();
            } catch (error: any) {
                ToastAlerta("Erro ao atualizar a categoria.", "erro");
            }
        } else {
            try {
                await cadastrar(`/categorias`, categoria, setCategoria);
                ToastAlerta(
                    "A categoria foi cadastrada com sucesso!",
                    "sucesso"
                );
                if (onSuccess) onSuccess();
            } catch (error: any) {
                ToastAlerta("Erro ao cadastrar a categoria.", "erro");
            }
        }

        setIsLoading(false);
        retornar();
    }

    return (
        <div className="container px-10 rounded flex flex-col mx-auto">
            <h1 className="text-4xl text-center my-8">
                {categoriaProps?.id === undefined
                    ? "Cadastrar categoria"
                    : "Editar categoria"}
            </h1>

            <form
                className="flex flex-col gap-4"
                onSubmit={gerarNovaCategoria}
            >
                <div className="flex flex-col gap-2">
                    <label htmlFor="nome">Nome da categoria</label>
                    <input
                        type="text"
                        placeholder="Nome da categoria"
                        name="nome"
                        className="border-2 border-slate-700 rounded p-2"
                        value={categoria.nome}
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            atualizarEstado(e)
                        }
                    />
                    <label htmlFor="descricao">Descrição da categoria</label>
                    <textarea
                        placeholder="Descreva aqui sua categoria"
                        name="descricao"
                        className="border-2 border-slate-700 rounded p-2"
                        value={categoria.descricao}
                        onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                            atualizarEstado(e)
                        }
                    />
                </div>
                <button
                    className="rounded text-slate-100 bg-[#c87770] px-10 my-5 
                               hover:bg-[#0942ac] py-2 mx-auto flex justify-center"
                    type="submit"
                >
                    {isLoading ? (
                        <ClipLoader
                            color="#4fffff"
                            size={24}
                        />
                    ) : (
                        <span>
                            {categoriaProps?.id === undefined
                                ? "Cadastrar"
                                : "Atualizar"}
                        </span>
                    )}
                </button>
            </form>
        </div>
    );
}

export default FormCategoria;
