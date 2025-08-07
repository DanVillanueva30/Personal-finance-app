import { Budget, Data, Transaction } from "../types";

export async function fetchBudgetsAPI() : Promise<Budget[]> {
    try {
        const response = await fetch('/data/data.json');
        const data : Data = await response.json();
        return data.budgets;
    } catch (error) {
        console.log(error);
        return [];
    }
}

export async function getLatestBudgetTransactions(categories: string[]) {
    try {
        const response = await fetch('/data/data.json');
        const data: { transactions: Transaction[] } = await response.json();
        const transactions = data.transactions;

        const filteredTransactions = transactions.filter(transaction =>
            categories.includes(transaction.category)
        );

        // Ordenar las transacciones por fecha (más recientes primero)
        const orderedTransactions = filteredTransactions.sort((a, b) => {
            return new Date(b.date).getTime() - new Date(a.date).getTime();
        });

        // Reducir las transacciones por categoría y tomar las últimas 3
        const latestTransactions = orderedTransactions.reduce((acc: { [key: string]: Transaction[] }, transaction: Transaction) => {
            const category = transaction.category; 
            if (!acc[category]) {
                acc[category] = [];
            }
            if (acc[category].length < 3) {
                acc[category].push(transaction);
            }
            return acc;
        }, {});
        return latestTransactions;
    } catch (error) {
        console.error('Error fetching or processing data:', error);
    }
}