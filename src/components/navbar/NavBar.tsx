import { House, Pill, SquaresFour } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function NavBar() {
    const [expanded, setExpanded] = useState(false);
    const [showText, setShowText] = useState(false);

    useEffect(() => {
        if (!showText) {
            setShowText(!showText);
        } else {
            setTimeout(() => {
                setShowText(!showText);
            }, 150);
        }
    }, [expanded]);

    return (
        <div className="relative">
            <div
                className={`bg-[#C8A2C8] transition-all duration-300 p-2 pt-5 flex flex-col gap-4
        ${
            expanded ? "w-48" : "w-15"
        } overflow-hidden  absolute top-0 left-0 h-full`}
                onMouseEnter={() => setExpanded(true)}
                onMouseLeave={() => setExpanded(false)}
            >
                <Link
                    to="/"
                    className="flex items-center gap-2 text-white hover:underline whitespace-nowrap"
                >
                    <House size={24} />
                    <span className={`${showText ? "hidden" : "inline"}`}>
                        Início
                    </span>
                </Link>

                <div className="flex items-center gap-2 text-white cursor-pointer whitespace-nowrap">
                    <Pill size={24} />
                    <span className={`${showText ? "hidden" : "inline"}`}>
                        Produtos
                    </span>
                </div>

                <Link
                    to="/categorias"
                    className="flex items-center gap-2 text-white hover:underline whitespace-nowrap"
                >
                    <SquaresFour size={24} />
                    <span className={`${showText ? "hidden" : "inline"}`}>
                        Categorias
                    </span>
                </Link>
            </div>
        </div>
    );
}
