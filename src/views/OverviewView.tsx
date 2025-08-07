import { useEffect, useMemo } from "react";
import ViewHeading from "../components/ViewHeading";
import { useFinanceStore } from "../store";
import { formatCurrency } from "../utils";
import PotsSummary from "../components/Overview/PotsSummary";
import TransactionsSummary from "../components/Overview/TransactionsSummary";
import BudgetsSummary from "../components/Overview/BudgetsSummary";
import RecurringSummary from "../components/Overview/RecurringSummary/RecurringSummary";


export default function OverviewView() {

    const { getBalanceDetails, balanceDetails, getPots, getBudgets, getTransactions, getRecurringBills, getLatestBudgetTransactions, budgets } = useFinanceStore();
    useEffect(() => {
        const fetchData = async () => {
            await Promise.allSettled([getBalanceDetails(), getPots(), getBudgets(), getTransactions(), getRecurringBills()]);
        }
        fetchData();
    }, []);
    const budgetCategories = useMemo(() => budgets.map(budget => budget.category), [budgets]);
    useEffect(() => {
        const fetchTransactions = async() => {
            await getLatestBudgetTransactions(budgetCategories);
            
        }
        fetchTransactions();
    }, [budgetCategories, getLatestBudgetTransactions]);

    return (
        <div>
            <ViewHeading title="Overview"/>
            <div className="mt-6 grid gap-4 md:grid-cols-3 md:gap-6 mb-8">
                <div className="p-4 md:p-6 rounded-xl bg-grey-900 space-y-4">
                    <h3 className="text-grey-300">Current Balance</h3>
                    <p className="font-bold text-3xl text-white">{ formatCurrency(balanceDetails.current, 'removeSymbol') }</p>
                </div>
                <div className="p-4 md:p-6 rounded-xl bg-white space-y-4">
                    <h3 className="text-grey-500">Income</h3>
                    <p className="font-bold text-3xl">{formatCurrency(balanceDetails.income, 'removeSymbol')}</p>
                </div>
                <div className="p-4 md:p-6 rounded-xl bg-white space-y-4">
                    <h3 className="text-grey-500">Expenses</h3>
                    <p className="font-bold text-3xl">{formatCurrency(balanceDetails.expenses, 'removeSymbol')}</p>
                </div>
            </div>

            {/* El diseño de la vista de resumen está hecho con css de forma manual, ya que era más sencillo y rapido de hacer, cada elemento de este contenedor es un item al cual vía props se le pasa que item es. */}
            <div className="space-y-6 xl:space-y-0 xl:grid xl:gap-4 grid-area">
                <PotsSummary item="item1"/>
                <TransactionsSummary item="item2"/>
                <BudgetsSummary  item="item3"/>
                <RecurringSummary item="item4"/>
            </div>
        </div>
    )
}
