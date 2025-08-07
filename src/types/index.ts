

export type Balance = {
    current: number;
    income: number;
    expenses: number;
};

export type Transaction = {
    avatar: string;
    name: string;
    category: string;
    date: string;
    amount: number;
    recurring: boolean;
}

export type Budget = {
    category: string;
    limit: number;
    theme: string;
}

export type Pot = {
    name: string;
    limit: number;
    total: number;
    theme: string;
}

export interface Data {
    balance: Balance;
    transactions: Transaction[];
    budgets: Budget[];
    pots: Pot[];
}

export type PotOrBudgetFormData = Pick<Pot, 'name' | 'limit' | 'theme'>;
export type AddToPot = {
    amount: string
}