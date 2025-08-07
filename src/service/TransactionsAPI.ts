import { Data, Transaction } from "../types";


export async function fetchTransactions(sortOption?: string, category?: string) {
    try {
        const response = await fetch('data/data.json');
        const data: Data = await response.json();
        let transactions = [...data.transactions];

        // if(sortOption === 'latest' && category === 'All Transactions') { // Al cargar el componente
        //     transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        // }

        // ordenar por fecha de forma descendente (últimas transacciones primero)
        transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());


        type SortOption = "Latest" | "Oldest" | "A to Z" | "Z to A" | "Highest" | "Lowest";
        const sortFunctions : Record<SortOption, (a: Transaction, b: Transaction) => number> = {
            Latest: (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
            Oldest: (a , b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
            'A to Z': (a, b) => a.name.localeCompare(b.name),
            'Z to A': (a, b) => b.name.localeCompare(a.name),
            Highest: (a, b) => b.amount - a.amount,
            Lowest: (a, b) => a.amount - b.amount
        }
        //Si se selecciona una opción de ordenamiento válida, ordenar
        if(sortOption && sortFunctions[sortOption as SortOption]) {
             transactions.sort(sortFunctions[sortOption as SortOption]);
        }

        const categories = ["Entertainment", "Bills", "Groceries", "Dining Out", "Transportation", "Personal Care", "Education", "Lifestyle", "Shopping", "General"];
        //Si se selecciona una categoría válida, filtrar
        if(category && categories.includes(category)) {
            transactions = transactions.filter(transaction => transaction.category === category);
        }
        
        //retorna las transacciones ordenadas y filtradas.
        return transactions;
    } catch (error) {
        console.log(error);
        return [];
    }
}