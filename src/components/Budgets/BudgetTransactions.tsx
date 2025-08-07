import { Link } from "react-router-dom";
import { useFinanceStore } from "../../store";
import { formatCurrency, formatLongDate } from "../../utils";

type BudgetTransactionsProps = {
    category: string;
}

export default function BudgetTransactions({category}: BudgetTransactionsProps) {

    const { latestTransactions } = useFinanceStore();
    const transactionCategory = category.split(' ').join('-');
    
    return (
        <div className="bg-beige-100 py-6 px-4 md:px-6 rounded-lg space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="font-bold">Latest Spending</h2>
                <Link to={`/transactions?category=${transactionCategory}`} className="flex items-center gap-3">
                    See all 
                    <img src="/images/icon-caret-right.svg" alt="Caret icon"/>
                </Link>
            </div>

            <div className="space-y-4">
                { latestTransactions[category]?.map((transaction, index) => (
                    <div key={index} className="flex items-center justify-between border-b border-grey-300  pb-4 last-of-type:border-none last-of-type:pb-0">
                        <div className="flex items-center gap-3">
                            <img src={transaction.avatar} alt="Transaction icon" className="rounded-full h-8 w-8 hidden md:block"/>
                            <h4 className="font-bold ">{transaction.name}</h4>
                        </div>
                        <div className="flex flex-col items-end justify-end ">
                            <p className="font-bold">{ formatCurrency(transaction.amount)  }</p>
                            <p className="text-grey-500 text-sm md:text-base text-end">{ formatLongDate(transaction.date, 'short') }</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
