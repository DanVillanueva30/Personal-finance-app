import { Listbox, ListboxButton, ListboxOption, ListboxOptions, Field, Label } from '@headlessui/react';
import { formatCurrency, formatLongDate, getTransactionState } from "../../utils";
import { useState } from 'react';
import { useFinanceStore } from '../../store';
import { Transaction } from '../../types';

const filterOptions = [
    { id: 1, value: 'Latest' },
    { id: 2, value: 'Oldest' },
    { id: 3, value: 'A to Z' },
    { id: 4, value: 'Z to A' },
    { id: 5, value: 'Highest' },
    { id: 6, value: 'Lowest' }
];

export default function RecurringBillsDetails() {
    const [selectedFilter, setSelectedFilter] = useState('latest');
    const recurringBills = useFinanceStore((state) => state.recurringBills);
    const getRecurringBills = useFinanceStore((state) => state.getRecurringBills);
    const [billsByName, setBillsByName] = useState([...recurringBills]); // Inicializar con todos los bills

    const handleChange = (value: string) => {
        setSelectedFilter(value);
        getRecurringBills(value);
    };

    const getTransactionStatusImg = (bill: Transaction): JSX.Element | null => {
        const transactionDate = new Date(bill.date);
        const state = getTransactionState(transactionDate);
        switch (state) {
            case 'paid':
                return <img src='/images/icon-bill-paid.svg' alt='Paid bill icon' className='w-4' />;
            case 'dueSoon':
                return <img src='/images/icon-bill-due.svg' alt='Due bill icon' className='w-4' />;
            default:
                return null;
        }
    };

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const searchValue = e.target.value.toLowerCase().trim();
        if (searchValue.trim().length === 0) {
            setBillsByName(recurringBills);
            return;
        }

        const filteredBills = recurringBills.filter(bill => bill.name.toLowerCase().includes(searchValue.trim().toLowerCase()));
        setBillsByName(filteredBills);
    }

    return (
        <section>
            <form className="flex items-center justify-between gap-6 relative pb-6 md:grid grid-cols-2">
                <div className="relative w-full">
                    <input
                        type="text"
                        name="search"
                        id="search"
                        className="border-grey-300 border p-4 outline-none rounded-lg relative w-full"
                        placeholder="Search Bills"
                        onChange={handleSearch}
                    />
                    <img
                        src="/images/icon-search.svg"
                        alt="Search icon"
                        className="absolute cursor-pointer w-5 top-1/2 transform -translate-y-1/2 right-4"
                    />
                </div>
                <Field className="flex items-center gap-2 justify-end">
                    <Label className="hidden md:block text-grey-500">Sort by</Label>
                    <Listbox value={selectedFilter} onChange={(value) => handleChange(value)}>

                        {({ open }) => (
                            <>
                                <ListboxButton className="md:border md:py-2 md:px-6 md:rounded-lg md:flex md:justify-center md:items-center md:gap-2 cursor-pointer">
                                    <img src="/images/icon-sort-mobile.svg" alt="Filter icon" className='w-6 md:hidden' />
                                    <span className='hidden md:block capitalize'>{selectedFilter}</span>
                                    <img src="/images/icon-caret-down.svg" alt="Caret icon" className={` hidden md:block transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                                </ListboxButton>
                                <ListboxOptions
                                    anchor="bottom end"
                                    className="space-y-4 p-4 border border-grey-100 rounded-lg bg-white [--anchor-gap:30px] md:[--anchor-gap:20px] shadow md:py-0"
                                >
                                    <ListboxOption value={''} disabled className="text-grey-300 pb-2 border-b border-grey-100 md:hidden">Sort by</ListboxOption>
                                    {filterOptions.map((option) => (
                                        <ListboxOption key={option.id} value={option.value} className={`${selectedFilter === option.value ? 'font-bold' : 'font-normal'} group cursor-pointer pb-2 border-b border-grey-100 text-sm md:text-base md:pr-6 hover:font-extrabold transition-all duration-300`}>
                                            {option.value}
                                        </ListboxOption>
                                    ))}
                                </ListboxOptions>
                            </>
                        )}
                    </Listbox>
                </Field>
            </form>
            <div className='w-full'>
                <table className='w-full'>
                    <thead className="hidden md:block py-4 border-b border-b-grey-100 mb-6">
                        <tr className='md:grid grid-cols-[2fr_1fr_1fr]'>
                            <th scope="col" className='text-grey-500 font-normal text-start'>Bill Title</th>
                            <th scope="col" className='text-grey-500 font-normal'>Due Date</th>
                            <th scope="col" className='text-grey-500 font-normal text-end'>Amount</th>
                        </tr>
                    </thead>
                    <tbody className="space-y-4">
                        {billsByName.length === 0 && (
                            <tr className="text-center">
                                <td className="text-center text-grey-900 font-bold text-xl">Transaction not found</td>
                            </tr>
                        )}
                        {billsByName.map((bill, index) => (
                            <tr key={index} className="grid grid-cols-2 gap-2 border-b border-grey-100 pb-4 md:grid-cols-[2fr_1fr_1fr] md:items-center last-of-type:border-none last-of-type:pb-0">
                                <th scope="row" className="flex items-center gap-4 col-start-1 col-end-3 md:col-end-2">
                                    <img src={`.${bill.avatar}`} alt={`${bill.name} icon`} className="w-12 rounded-full" />
                                    <p>{bill.name}</p>
                                </th>
                                <td className="text-green text-sm md:col-start-2 md:col-end-3 md:text-center flex items-center gap-3">
                                    <span>
                                        {`${selectedFilter === 'Latest' || selectedFilter === 'Oldest' ? '' : 'Monthly - '}`}
                                        {selectedFilter === 'Latest' ? formatLongDate(bill.date, 'long') : selectedFilter === 'Oldest' ? formatLongDate(bill.date, 'long') : formatLongDate(bill.date)}
                                    </span>
                                    <span>{getTransactionStatusImg(bill)}</span>
                                </td>
                                <td className="font-bold text-end"> {formatCurrency(bill.amount, 'removeSymbol')}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
