import ViewHeading from "../components/ViewHeading";
import { useNavigate } from "react-router-dom";
import { formatCurrency, mapCategoryUsage } from "../utils";
import { themeColors } from "../lib";   
import { useEffect, useMemo, useState } from "react";
import { useFinanceStore } from "../store";
import BudgetCard from "../components/Budgets/BudgetCard";
import AddBudgetModal from "../components/Budgets/AddBudgetModal";
import EditBudgetModal from "../components/Budgets/EditBudgetModal";
import DeleteBudgetModal from "../components/Budgets/DeleteBudgetModal";
import DonutChart from "../components/Budgets/DonutChart";

export default function BudgetsView() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const { budgets, getBudgets, getLatestBudgetTransactions, latestTransactions } = useFinanceStore();
    useEffect(() => {
        const fetchData = async() => {
            await getBudgets();
            setIsLoading(false);
        }
        fetchData();
    }, [getBudgets]);
    const budgetCategories = useMemo(() => budgets.map(budget => budget.category), [budgets]);
    useEffect(() => {
        const fetchTransactions = async() => {
            await getLatestBudgetTransactions(budgetCategories);
            
        }
        fetchTransactions();
    }, [budgetCategories, getLatestBudgetTransactions]);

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
    const usedBudgetCategories  = budgets.map((budget) => budget.category);
    const categoryUsageMap  = mapCategoryUsage(usedBudgetCategories);

    if(isLoading) return <p>Loading...</p>
    return (
        <>
            <div className="flex items-center justify-between">
                <ViewHeading title="Budgets" />
                <button
                    type="button"
                    disabled={categoryUsageMap.length === 0}
                    className={`${categoryUsageMap.length === 0 ? 'opacity-70 cursor-not-allowed' : 'opacity-100 cursor-pointer'} capitalize bg-grey-900 text-white font-bold tracking-wider rounded-lg py-4 md:py-6 px-4 hover:opacity-75 transition-all duration-200`}
                    onClick={() => navigate(location.pathname + '?newBudget=true')}
                >+ Add new budget</button>
            </div>

            <div className="xl:grid xl:grid-cols-5 gap-4">
                <section className="bg-white rounded-lg space-y-8 p-4 md:space-y-0 mt-8 md:flex md:items-center md:py-10 md:px-8 md:gap-12 xl:flex-col xl:h-fit xl:col-start-1 xl:col-end-3">
                    <div className="relative pt-4 md:pt-0">
                        <DonutChart budgets={budgetsWithDetails} />
                    </div>
                    <div className="space-y-4 md:w-full">
                        <h2 className="font-bold capitalize text-xl">Spending summary</h2>
                        {budgetsWithDetails.map(budget => (
                            <div key={budget.theme} className="flex items-center justify-between border-b border-grey-100 pb-3 last-of-type:border-none last-of-type:pb-0 xl:gap-8">
                                <h3 className="flex items-center gap-4">
                                    <span className={`${themeColors[budget.theme]} w-1 h-5 block rounded-lg`}></span>
                                    <span className="text-grey-500">{budget.category}</span>
                                </h3>
                                <p className="flex items-center gap-4">
                                    <span className="font-bold text-xl ">{ formatCurrency(budget.spent, 'removeSymbol') }</span>
                                    <span className="text-grey-500">of {formatCurrency(budget.limit)}</span>
                                </p>
                            </div>
                        ))}
                    </div>
                </section> {/**Summary */}
                <div className="mt-8 grid grid-cols-1 gap-4 xl:col-start-3 xl:col-end-6">
                    {budgetsWithDetails.map(budget => (
                        <BudgetCard key={budget.theme} budget={budget} spent={budget.spent} />
                    ))}
                </div>
            </div>
            <AddBudgetModal />
            <EditBudgetModal />
            <DeleteBudgetModal />
        </>
    )
}
