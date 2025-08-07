import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { Balance, Budget, Pot, PotOrBudgetFormData, Transaction } from "./types"
import { sortedRecurringBills } from "./service/RecurringBillsService";
import { createNewPotAPI, fetchPotsAPI } from "./service/PotsAPI";
import { fetchBudgetsAPI, getLatestBudgetTransactions } from "./service/BudgetsAPI";
import { fetchTransactions } from "./service/TransactionsAPI";
import { fetchBalanceAPI } from "./service/OverviewAPI";


type FinanceAppState = {
    recurringBills: Transaction[];
    pots: Pot[];
    budgets: Budget[];
    transactions: Transaction[];
    balanceDetails: Balance;
    activePot: Pot | null;
    activeBudget: Budget | null;
    latestTransactions: { [key: string]: Transaction[] };
    getRecurringBills: (param?: string) => Promise<void>;
    getPots: () => Promise<void>;
    createNewPot: (data: PotOrBudgetFormData) => void;
    getUniquePot: (id: string) => void;
    addToPot: (id: string, amount:number) => void;
    editPot: (id: string, data: PotOrBudgetFormData) => void;
    withdrawFromPot: (id: string, amount:number) => void;
    deletePot: (id: string) => void;
    getBudgets: () => Promise<void>;
    getLatestBudgetTransactions: (categories: string[]) => Promise<void>;
    createNewBudget: (data: PotOrBudgetFormData) => void;
    getUniqueBudget: (id: string) => void;
    editBudget: (id:string, data: PotOrBudgetFormData) => void;
    deleteBudget: (id: string) => void;
    getTransactions: (sortOption?: string, category?: string) => Promise<void>;
    getBalanceDetails: () => Promise<void>;
}

export const useFinanceStore = create<FinanceAppState>()(
    devtools(
        persist((set, get) => ({
            recurringBills: [],
            pots: [],
            budgets: [],
            transactions: [],
            balanceDetails: {} as Balance,
            activePot: {} as Pot,
            activeBudget: {} as Budget,
            latestTransactions: {},
            getRecurringBills: async(param) => {
                const recurringBills = await sortedRecurringBills(param);
                set({
                    recurringBills
                });
            },
            getPots: async() => {
                const storedPots = get().pots;
                if (storedPots.length === 0) {
                    const pots = await fetchPotsAPI();
                    set({ pots });
                }
            },
            createNewPot: async(data) => {
                const newPot =  await createNewPotAPI(data);
                set((state) => ({
                    pots: [...state.pots, newPot],
                }));
            },
            getUniquePot: (id) => {
                const state = get();
                const activePot = state.pots.find(pot => pot.theme === `#${id}`) || null;
                set({ activePot });
            }, 
            addToPot: (id, amount) => {
                set((state) => {
                    const updatedPots = state.pots.map(pot =>
                        pot.theme === `#${id}` ? { ...pot, total: pot.total + amount } : pot
                    );
                    //Si se agrega dinero a un pot se deduce ese monto del balance actual
                    const storedBalance = get().balanceDetails;
                    const updatedBalance = amount !== 0 ? storedBalance.current - amount : storedBalance.current;
                    set({ balanceDetails: { ...storedBalance, current: updatedBalance } });
                    // Actualizar el pot activo si es que se está modificando
                    const updatedActivePot = updatedPots.find(pot => pot.theme === `#${id}`) || null;
                    return { pots: updatedPots, activePot: updatedActivePot };
                });
            },
            editPot: (id, data) => {
                set((state) => {
                    const updatedPots = state.pots.map(pot =>
                        pot.theme === `#${id}` ? { ...pot, ...data } : pot
                    );
                    const updatedActivePot = updatedPots.find(pot => pot.theme === `#${id}`) || null;
                    return { pots: updatedPots, activePot: updatedActivePot };
                });
            },
            withdrawFromPot: (id, amount) => {
                set((state) => {
                    const updatedPots = state.pots.map(pot => 
                        pot.theme === `#${id}` ? { ...pot, total: pot.total - amount }: pot
                    );
                    //Si se retira dinero a un pot se suma ese monto del balance actual
                    const storedBalance = get().balanceDetails;
                    const updatedBalance = amount !== 0 ? storedBalance.current + amount : storedBalance.current;
                    set({ balanceDetails: { ...storedBalance, current: updatedBalance } });
                    const updatedActivePot = updatedPots.find(pot => pot.theme === `#${id}`) || null;   
                    return { pots:updatedPots, activePot: updatedActivePot};
                });
            },
            deletePot: (id) => {
                set((state) => {
                    const potToDelete = state.pots.find(pot => pot.theme === `#${id}`);
                    if (potToDelete) {
                        // Si se elimina un pot, se debe actualizar el balance actual
                        const storedBalance = get().balanceDetails;
                        const updatedBalance = storedBalance.current + potToDelete.total;
                        set({ balanceDetails: { ...storedBalance, current: updatedBalance } });
                    }
                    const updatedPots = state.pots.filter(pot => pot.theme !== `#${id}`);
                    return {pots: updatedPots, activePot: null};
                })
            },
            getBudgets: async() => {
                const storedBudgets = get().budgets;
                if(storedBudgets.length === 0) {
                    const budgets = await fetchBudgetsAPI();
                    set({ budgets });
                }
            },
            getLatestBudgetTransactions: async(categories) => {
                const transactions = await getLatestBudgetTransactions(categories);
                set({ latestTransactions: transactions });
            },
            createNewBudget(data) {
                set((state) => {
                    const newBudget: Budget = { ...data, limit: Number(data.limit), category: data.name }
                    return { budgets: [...state.budgets, newBudget] }
                });
            },
            getUniqueBudget: (id) => {
                const state = get();
                const activeBudget = state.budgets.find(budget => budget.theme === `#${id}`) || null;
                set({ activeBudget });
            },
            editBudget: (id, data) => {
                set((state) => {
                    const updatedBudgets = state.budgets.map(budget => 
                        budget.theme === `#${id}` ? {...budget, ...data} : budget
                    );
                    const updatedActiveBudget = updatedBudgets.find(budget => budget.theme === `#${id}`) || null;
                    return { budgets: updatedBudgets, activeBudget: updatedActiveBudget };
                });
            },
            deleteBudget: (id) => {
                set((state) => {
                    const updatedBudgets = state.budgets.filter(budget => budget.theme !== `#${id}`);
                    return { budgets: updatedBudgets, activeBudget: null }
                });
            },
            getTransactions: async(sortOption, category) => {
                const transactions = await fetchTransactions(sortOption, category);
                set({ transactions });
            },
            getBalanceDetails: async() => {
                const storedBalance = get().balanceDetails;
                if(Object.keys(storedBalance).length === 0) {
                    const balanceDetails : Balance = await fetchBalanceAPI();
                    set({ balanceDetails });
                }
            }
        }), {
            name: 'personal-app-storage'
        }) //localStorage
    ) //Devtools
)// useCartStore