import { Data, Transaction } from "../types";


export async function fetchRecurringBills() : Promise<Transaction[]> {
    try {
        const response = await fetch('/data/data.json');
        const data : Data = await response.json();
        const uniqueRecurrentTransactions = data.transactions.reduce<{ set: Set<string>; transactions: Transaction[] }>((acc, transaction: Transaction) => {
            if(transaction.recurring && !acc.set.has(transaction.name)) {
                acc.set.add(transaction.name);
                acc.transactions.push(transaction);
            }
            return acc;
        }, { set: new Set<string>(), transactions: [] }).transactions;
        return uniqueRecurrentTransactions;
    } catch (error) {
        console.log(error);
        return []
    }
}
//Ordena las transacciones según el parámetro dado, si no existe por default las ordena desde la primera del mes a la última.
export async function sortedRecurringBills(param?: string) {
    try {
        const uniqueRecurrentTransactions = await fetchRecurringBills();
        const sortedTransactions = uniqueRecurrentTransactions.sort((a, b) => {
            const dayA = new Date(a.date).getDate();
            const dayB = new Date(b.date).getDate();

            switch (param) {
                case 'Latest':
                    return dayA - dayB;
                case 'Oldest':
                    return dayB - dayA;
                case 'A to Z':
                    return a.name.localeCompare(b.name);
                case 'Z to A':
                    return b.name.localeCompare(a.name);
                case 'Highest':
                    return a.amount - b.amount;
                case 'Lowest':
                    return b.amount - a.amount;
                default:
                    return dayA - dayB;
            }
        });
        return sortedTransactions;

    } catch (error) {
        console.log(error);
        return [];
    }
}

