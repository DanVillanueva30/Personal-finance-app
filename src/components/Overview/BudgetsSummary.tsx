import { Link } from "react-router-dom";
import { useFinanceStore } from "../../store";
import DonutChart from "../Budgets/DonutChart";
import { useMemo } from "react";
import { themeColors } from "../../lib";
import { formatCurrency } from "../../utils";


export default function BudgetsSummary({item}: {item: string}) {

    const { budgets, latestTransactions } = useFinanceStore();

    const budgetsWithDetails = useMemo(() => {
        return budgets.map(budget => {
            const transactions = latestTransactions?.[budget.category] || [];
            const spent = transactions.reduce((acc, transaction) => acc + transaction.amount, 0);
            return {
                ...budget,
                spent,
                color: themeColors[budget.theme],
            };
        });
    }, [budgets, latestTransactions]);

    const budgetTheme = (theme: string) => themeColors[theme];

    return (

        <section className={`px-4 py-6 bg-white rounded-xl md:p-8  ${item}`}>
            <div className="flex justify-between items-center mb-4 md:mb-8">
                <h2 className="font-bold text-2xl">Budgets</h2>
                <Link to="/budgets" className="flex items-center gap-3">
                    <span className="text-grey-500 capitalize">See details</span>
                    <img src="/images/icon-caret-right.svg" alt="Caret icon" />
                </Link>
            </div>
            <div className="space-y-6 md:space-y-0 md:grid grid-cols-3 gap-4">
                <div className="col-start-1 col-end-4">
                    <DonutChart budgets={budgetsWithDetails} />
                </div>
                    <div className="grid grid-cols-2 gap-y-5 col-start-3 col-end-6 md:grid-cols-1 md:col-start-4 md:col-end-5">
                        {budgetsWithDetails.map(budget => (
                            <div className="flex items-center gap-3" key={budget.theme}>
                                <span className={`w-[5px] h-12 rounded-t-lg rounded-b-lg ${budgetTheme(budget.theme)}`}></span>
                                <div>
                                    <p className="text-grey-500 truncate text-sm">{budget.category}</p>
                                    <p className="font-bold">{formatCurrency(budget.limit, 'removeSymbol')}</p>
                                </div>
                            </div>
                        ))}
                    </div>
            </div>
        </section>
    )
}
