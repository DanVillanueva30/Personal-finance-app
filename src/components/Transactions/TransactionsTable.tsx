import { formatCurrency, formatLongDate } from "../../utils";
import { Transaction } from "../../types";

type TransactionsTableProps = {
    transactions: Transaction[];
}

export default function TransactionsTable({transactions}: TransactionsTableProps) {


    if(transactions.length === 0) return <p className="text-center font-bold my-8">No transactions found</p>
    return (
        <div className="w-full pt-8">
            <table className="w-full">
                <thead>
                    <tr className="hidden md:grid md:grid-cols-9 pb-4 border-b border-grey-100">
                        <th scope="col" className="font-normal text-grey-500 col-start-1 col-end-4 text-start">Recipient / Sender</th>
                        <th scope="col" className="font-normal text-grey-500 col-start-4 col-end-6 text-start"> Category</th>
                        <th scope="col" className="font-normal text-grey-500 col-start-6 col-end-8 text-start">Transaction Date</th>
                        <th scope="col" className="font-normal text-grey-500 col-start-8 col-end-10 text-end">Amount</th>
                    </tr>
                </thead>
                <tbody >
                    {transactions.map((transaction, index) => (
                        <tr className="grid grid-rows-2 grid-cols-5 items-center gap-x-2 border-b border-grey-100 py-4 md:grid-rows-1 md:grid-cols-9 md:gap-x-0 last-of-type:pb-0 last-of-type:border-none" key={index}>
                            <th className="col-start-2 col-end-4 text-start text-sm self-end truncate md:self-auto md:text-base">{transaction.name}</th>
                            <td className="row-start-1 row-end-3 md:row-start-1 md:row-end-2">
                                <img src={transaction.avatar} alt="Avatar img" className="rounded-full md:w-16 xl:w-20" />
                            </td>
                            <td className="row-start-2 row-end-3 col-start-2 col-end-4 self-start text-xs md:row-start-1 md:row-end-2 md:col-start-4 md:col-end-6 md:self-auto md:text-base md:text-grey-500 md:w-full">{transaction.category}</td>
                            <td className="col-start-4 col-end-6 text-end self-start text-xs md:col-start-6 md:col-end-8 md:self-auto md:text-start md:text-base md:text-grey-500"> { formatLongDate(transaction.date, 'short') } </td>
                            <td className={`${transaction.amount > 0 ? 'text-green' : 'text-grey-900'} row-start-1 row-end-2 col-start-4 col-end-6 text-end self-end font-bold text-sm md:col-start-8 md:col-end-10 md:self-auto md:text-base`}>
                                {transaction.amount > 0 ? '+' : ''}{ formatCurrency(transaction.amount) }
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
