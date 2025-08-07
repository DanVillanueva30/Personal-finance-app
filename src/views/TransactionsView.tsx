import { Field, Label, Listbox, ListboxButton, ListboxOptions, ListboxOption } from "@headlessui/react";
import ViewHeading from "../components/ViewHeading";
import React, { useEffect, useMemo, useState } from "react";
import { useFinanceStore } from "../store";
import TransactionsTable from "../components/Transactions/TransactionsTable";
import Paginator from "../components/Transactions/Paginator";
import { useSearchParams } from "react-router-dom";

const sortOptions = [
    { id: 1, value: 'Latest' },
    { id: 2, value: 'Oldest' },
    { id: 3, value: 'A to Z' },
    { id: 4, value: 'Z to A' },
    { id: 5, value: 'Highest' },
    { id: 6, value: 'Lowest' }
]

const categories = [
    { id: 1, value: 'All Transactions' },
    { id: 2, value: 'Entertainment' },
    { id: 3, value: 'Bills' },
    { id: 4, value: 'Groceries' },
    { id: 5, value: 'Dining Out' },
    { id: 6, value: 'Transportation' },
    { id: 7, value: 'Personal Care' },
    { id: 8, value: 'Education' },
    { id: 9, value: 'Lifestyle' },
    { id: 10, value: 'Shopping' },
    { id: 11, value: 'General' },
]

export default function TransactionsView() {
    const [searchParams, setSearchParams] = useSearchParams();
    const currentPage = parseInt(searchParams.get('page') || '1', 10);
    //Formatea el parámetro de búsqueda de categoría para que coincida con los valores del array categories
    const categoryParam = searchParams.get('category');
    //Si el parámetro de búsqueda de categoría no existe, se usa el primer valor del array categories como valor por defecto.
    const formatedCategoryParam = categoryParam ? categoryParam.replace(/-/g, ' ') : categories[0].value;

    const [selectedFilter, setSelectedFilter] = useState('latest');
    const [selectedCategory, setSelectedCategory] = useState(formatedCategoryParam);
    const { getTransactions, transactions } = useFinanceStore();
    const [sortedTransactions, setSortedTransactions] = useState(transactions);


    //Obtiene las transacciones al cargar el componente y cuando cambian los filtros o la categoría seleccionada.
    useEffect(() => {
        const fetchData = async () => {
            await getTransactions(selectedFilter, selectedCategory);
        }
        fetchData()
    }, [getTransactions, selectedCategory, selectedFilter]);

    //Sincroniza el estado de selectedCategory con el parámetro de búsqueda de categoría formateado.
    useEffect(() => {
        setSelectedCategory(formatedCategoryParam);
    }, [formatedCategoryParam]);

    //Si hay transacciones y la página actual es mayor a la cantidad total de páginas disponibles o menor que 1, redirige a la página 1.
    useEffect(() => {
        if (transactions.length > 0 && (currentPage > Math.ceil(transactions.length / 10) || currentPage < 1)) {
            setSearchParams({ page: '1' });
        }
    }, [transactions, currentPage, setSearchParams]);

    // Cuando las transacciones cambian, se actualiza el estado de sortedTransactions.
    useEffect(() => {
        setSortedTransactions(transactions);
    }, [transactions]);


    const handleCategoryChange = (value: string) => {
        setSelectedCategory(value);
        const formattedValue = value === 'All Transactions' ? null : value.replace(/\s+/g, '-');

        setSearchParams((prev) => {
            const newParams = new URLSearchParams(prev);
            if (formattedValue) {
                newParams.set('category', formattedValue);
            } else {
                newParams.delete('category');
            }
            newParams.set('page', '1'); // Reiniciar la página a 1 al cambiar la categoría
            return newParams;
        });
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const searchValue = e.target.value.toLowerCase().trim();
        if (searchValue.trim() === '') {
            return setSortedTransactions(transactions);
        }
        const filteredTransacions = sortedTransactions.filter(transaction => transaction.name.toLowerCase().includes(searchValue.trim().toLowerCase()));
        setSortedTransactions(filteredTransacions);
    }

    const transactionsPerPage = useMemo(() => {
        const start = (currentPage - 1) * 10;
        return sortedTransactions.slice(start, start + 10);
    }, [sortedTransactions, currentPage]);


    return (
        <>
            <ViewHeading title="Transactions" />
            <div className="bg-white p-6 rounded-xl mt-6 md:mt-8">
                <div className="w-full flex items-center gap-4 md:gap-0 md:justify-between xl:grid xl:grid-cols-6">
                    <div className="relative w-full md:w-auto xl:col-start-1 xl:col-end-3  ">
                        <input
                            type="text"
                            name="search"
                            id="search"
                            className="border-grey-300 border p-4 outline-none rounded-lg relative w-full md:w-auto xl:w-full cursor-pointer"
                            placeholder="Search Transactions"
                            onChange={handleChange}
                        />
                        <img
                            src="/images/icon-search.svg"
                            alt="Search icon"
                            className="absolute w-5 top-1/2 cursor-pointer transform -translate-y-1/2 right-4"
                        />
                    </div>
                    <div className="xl:col-start-3 xl:col-end-5">
                        <Field className="flex items-center gap-2 justify-end">
                            <Label className="hidden md:block text-grey-500">Sort by</Label>
                            <Listbox value={selectedFilter} onChange={setSelectedFilter} >
                                {({ open }) => (
                                    <>
                                        <ListboxButton className="md:border md:py-2 md:px-6 md:rounded-lg md:flex md:justify-center md:items-center md:gap-2 cursor-pointer">
                                            <img src="/images/icon-sort-mobile.svg" alt="Filter icon" className='w-6 md:hidden' />
                                            <span className='hidden md:block capitalize'>{selectedFilter}</span>
                                            <img src="/images/icon-caret-down.svg" alt="Caret icon" className={`hidden md:block transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                                        </ListboxButton>

                                        <ListboxOptions
                                            anchor="bottom end"
                                            className="space-y-4 p-4 border border-grey-100 rounded-lg bg-white [--anchor-gap:30px] md:[--anchor-gap:20px] shadow md:py-0"
                                        >
                                            <ListboxOption value={''} disabled className="text-grey-300 pb-2 border-b border-grey-100 md:hidden">Sort by</ListboxOption>
                                            {sortOptions.map((option) => (
                                                <ListboxOption key={option.id} value={option.value} className={`${selectedFilter === option.value ? 'font-bold' : 'font-normal'} group cursor-pointer pb-2 border-b border-grey-100 text-sm md:text-base md:pr-6 hover:font-extrabold transition-all duration-300`}>
                                                    {option.value}
                                                </ListboxOption>
                                            ))}
                                        </ListboxOptions>
                                    </>
                                )}
                            </Listbox>
                        </Field>
                    </div> {/**Sort options */}


                    <div className="xl:col-start-5 xl:col-end-7">
                        <Field className="flex items-center gap-2 justify-end">
                            <Label className="hidden md:block text-grey-500">Category</Label>
                            <Listbox value={selectedCategory} onChange={handleCategoryChange}>

                                {({ open }) => (
                                    <>
                                        <ListboxButton className="md:border md:py-2 md:px-6 md:rounded-lg md:flex md:justify-center md:items-center md:gap-2 cursor-pointer">
                                            <img src="/images/icon-filter-mobile.svg" alt="Filter icon" className='w-6 md:hidden' />
                                            <span className='hidden md:block capitalize'>{selectedCategory}</span>
                                            <img src="/images/icon-caret-down.svg" alt="Caret icon" className={`hidden md:block transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                                        </ListboxButton>
                                        <ListboxOptions
                                            anchor="bottom end"
                                            className="space-y-4 p-4 border border-grey-100 rounded-lg bg-white [--anchor-gap:30px] md:[--anchor-gap:20px] shadow md:py-0"
                                        >
                                            <ListboxOption value={''} disabled className="text-grey-300 pb-2 border-b border-grey-100 md:hidden">All Transactions</ListboxOption>
                                            {categories.map((category) => (
                                                <ListboxOption key={category.id} value={category.value} className={`${selectedFilter === category.value ? 'font-bold' : 'font-normal'} group cursor-pointer pb-2 border-b border-grey-100 text-sm md:text-base md:pr-6 hover:font-extrabold transition-all duration-300`}>
                                                    {category.value}
                                                </ListboxOption>
                                            ))}
                                        </ListboxOptions>
                                    </>
                                )}
                            </Listbox>
                        </Field>
                    </div>
                </div> {/**Filter options */}
                <TransactionsTable transactions={transactionsPerPage} />
                <Paginator transactions={sortedTransactions} />
            </div> {/**Container */}
        </>
    )
}
