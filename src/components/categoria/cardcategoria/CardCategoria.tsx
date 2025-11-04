import Categoria from "../../../models/Categoria";
import DeletarCategoria from "../deletarcategoria/DeletarCategoria";
import ModalCategoria from "../modalcategoria/ModalCategoria";

interface CardCategoriaProps {
    categoria: Categoria;
    onSuccess?: () => void;
}

function CardCategoria({ categoria, onSuccess }: CardCategoriaProps) {
    return (
        <div className="border flex flex-col overflow-hidden justify-between">
            <header className="py-2 px-6 bg-[#0B57E3] text-white font-bold text-2xl">
                {categoria.nome}
            </header>
            <p className="p-8 text-3xl bg-slate-200 h-full">
                {categoria.descricao}
            </p>

            <div className="flex">
                <div
                    className="w-full text-slate-100 bg-[#0B9BE3] hover:cursor-pointer hover:bg-[#0e74a7f5] 
                        flex items-center justify-center py-2"
                >
                    <ModalCategoria
                        categoria={categoria}
                        text="Editar"
                        onSuccess={onSuccess}
                    />
                </div>
                <div
                    className="w-full text-slate-100 bg-red-500 hover:cursor-pointer hover:bg-red-800 
                        flex items-center justify-center py-2"
                >
                    <DeletarCategoria
                        categoriaProps={categoria}
                        onSuccess={onSuccess}
                    />
                </div>
            </div>
        </div>
    );
}

export default CardCategoria;
