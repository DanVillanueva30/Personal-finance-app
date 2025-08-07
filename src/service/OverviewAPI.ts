import { Data } from "../types";

export async function fetchBalanceAPI() {
    try {
        const response = await fetch('/data/data.json');
        const data: Data = await response.json();
        return data.balance;
    } catch (error) {
        console.log(error);
        return { current: 0, income: 0, expenses: 0 }
    }
}
