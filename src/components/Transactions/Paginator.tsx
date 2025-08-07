import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Transaction } from "../../types";

type PaginatorProps = {
    transactions: Transaction[];
}

export default function Paginator({transactions}: PaginatorProps) {
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);
    const page = queryParams.get('page');
    const currentPage = page ? parseInt(page) : 1;
    const pages = Math.ceil(transactions.length / 10); //crea de forma dinámica el número de páginas.

    const isFirstPage = currentPage === 1;
    const isLastPage = currentPage === pages;

    const [pagesToShow, setPagesToShow] = useState<(number | string)[]>([]);
    useEffect(() => {
        const total = pages;
        const current = currentPage;
        const visiblePages: (number | string)[] = [];

        if (total <= 4) {
            // Si hay 4 o menos páginas, muéstralas todas
            for (let i = 1; i <= total; i++) {
                visiblePages.push(i);
            }
        } else if (current <= 2) {
            // Al principio
            visiblePages.push(1, 2, "...", total);
        } else if (current === 3) {
            // En la tercera página ya podemos mostrar ..., 3, ..., total
            visiblePages.push("...", 3, "...", total);
        } else if (current < total - 2) {
            // En el medio
            visiblePages.push("...", current, "...", total);
        }  else if (current < total - 1) {
            // En el medio
            visiblePages.push("...", current, "...", total);
        } else {
            // Al final
            visiblePages.push(1, "...", total - 1, total);
        }

        setPagesToShow(visiblePages);
    }, [ currentPage, pages]);

    // Si no hay transacciones, no renderizar nada
    if(transactions.length === 0) return <></>
    return (

        <div className={`flex items-center gap-3  mt-8 md:gap-6 ${pages === 1 ? 'justify-center' : 'justify-center'}`}>
            <button
                type="button"
                disabled={isFirstPage}
                onClick={() => navigate(`?page=${currentPage - 1}`)}
                className={`group ${isFirstPage ? 'invisible' : 'py-4 px-5 border border-grey-900 rounded-lg md:flex items-center gap-4 md:py-4 hover:bg-grey-500 hover:text-white transition hover:border-grey-500 group'}`}
            >
                <img src="/images/icon-caret-left.svg" alt="Caret icon" className="transition group-hover:invert group-hover:brightness-0"/>
                <span className="hidden md:block ">Prev</span>
            </button>

            {pagesToShow.map((page, index) => (
                <button
                    key={index}
                    disabled={page === '...'}
                    onClick={() => navigate(`?page=${page}`)}
                    className={`py-2 px-3 border border-grey-900 rounded-lg md:flex items-center gap-4 md:py-4 md:px-6 hover:bg-grey-500 hover:text-white transition hover:border-grey-500 ${currentPage === page ? 'bg-grey-900 text-white hover:bg-grey-900' : 'bg-white text-grey-900 '} `}
                >
                    {page}
                </button>
            ))}

            <button
                type="button"
                disabled={isLastPage}
                onClick={() => navigate(`?page=${currentPage + 1}`)}
                className={`group ${isLastPage ? 'invisible' : 'py-4 px-5 border border-grey-900 rounded-lg md:flex items-center gap-4 md:py-4 hover:bg-grey-500 hover:text-white transition hover:border-grey-500'}`}
            >
                <span className="hidden md:block">Next</span>
                <img src="/images/icon-caret-right.svg" alt="Caret icon" className="transition group-hover:invert group-hover:brightness-0"/>
            </button>
        </div>
    )
}
