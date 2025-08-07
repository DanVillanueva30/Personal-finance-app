import { Link } from "react-router-dom";
import { useFinanceStore } from "../../store";
import { formatCurrency, formatLongDate } from "../../utils";


export default function TransactionsSummary({item}: {item: string}) {

    const { transactions } = useFinanceStore();
    const sortedTransactions = [...transactions].sort((a, b) =>  new Date(b.date).getTime() - new Date(a.date).getTime()).splice(0, 5);
    
    return (
        <section className={`px-4 py-6 bg-white rounded-xl md:p-8  ${item}`}>
            <div className="flex justify-between items-center mb-4 md:mb-8">
                <h2 className="font-bold text-2xl">Transactions</h2>
                <Link to="/transactions" className="flex items-center gap-3">
                    <span className="text-grey-500 capitalize">See details</span>
                    <img src="/images/icon-caret-right.svg" alt="Caret icon" />
                </Link>
            </div>

            <div className="space-y-4">
                {sortedTransactions.map((transaction, index) => (
                    <div key={index} className="flex items-center justify-between border-b border-grey-100 pb-4 last-of-type:border-none last-of-type:pb-0">
                        <div className="flex items-center gap-3">
                            <img src={`${transaction.avatar}`} alt="Transaction image" className="rounded-full h-8 md:h-10"/>
                            <p className="font-bold truncate">{transaction.name}</p>
                        </div>
                        <div className="flex flex-col items-end md:gap-2">
                            <p className={`font-bold ${transaction.amount > 0 ? 'text-green' : 'text-grey-900'}`}>
                            {transaction.amount > 0 ? '+' : ''}{ formatCurrency(transaction.amount) }
                            </p>
                            <p className="text-grey-500 text-sm">{formatLongDate(transaction.date, 'short')}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
