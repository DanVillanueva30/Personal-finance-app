import { Data, Pot, PotOrBudgetFormData } from "../types";


export async function fetchPotsAPI() : Promise<Pot[]> {
    try {
        const response = await fetch('/data/data.json');
        const data: Data = await response.json();
        return data.pots;
    } catch (error) {
        console.log(error);
        return [];
    }
}

export async function createNewPotAPI(potData: PotOrBudgetFormData): Promise<Pot> {
    return { ...potData, total: 0 };
}