import { Pot, Budget, Transaction } from "../types";
export function formatCurrency(amount: number, MathSymbol?: string) {
    const formatedAmount = MathSymbol === 'removeSymbol' ? Math.abs(amount) : amount;
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(formatedAmount);
}

//Toma una fecha como string, la transforma en objeto para poder formatearla y despues la retorna como string
export function formatLongDate(daterStr: string, format?: string) {
    const dateObj = new Date(daterStr);
    const day = dateObj.getDate();
    const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hour12: false
    }
    const optionsWithoutTime: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }

    const getOrdinalSuffix = (n: number) => {
        const suffixes = ["th", "st", "nd", "rd"];
        const v = n % 100;
        return suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0];
    };
    const currentMonth = 'Aug';
    const shortDate = new Intl.DateTimeFormat('en-GB', options).format(dateObj);
    const dateWithoutTime = new Intl.DateTimeFormat('en-GB', optionsWithoutTime).format(dateObj);
    const ordinalDay = day + getOrdinalSuffix(day);
    const dateMonth = shortDate.split(' ')[1]
    const dateWithCurrentMonth = shortDate.replace(dateMonth, currentMonth);

    switch (format) {
        case 'ordinal':
            return ordinalDay;
        case 'short':
            return dateWithoutTime;
        case 'long':
            return dateWithCurrentMonth;
        default:
            return ordinalDay;
    }
}
//Con la fecha fija del README se hacen cálculos para saber si la transacción ya ha sido pagada, si está por pagarse en los próximos 5 días o si aún falta tiempo.
export function getTransactionState(transactionDate: Date) {
    const latestTransactionDate = new Date("2024-08-19T14:23:11Z"); // latest overall transaction in the app Emma Richardson 19 August.
    const currentDay = latestTransactionDate.getDate();
    const transactionDay = transactionDate.getDate();
    if (transactionDay < currentDay) {
        return 'paid';
    } else if (transactionDay >= currentDay && transactionDay <= currentDay + 5) {
        return 'dueSoon';
    } else {
        return 'upcoming';
    }
}

export function processSummary(transactions: Transaction[]) {
    let paidCount = 0;
    let paidTotal = 0;
    let dueSoonCount = 0;
    let dueSoonTotal = 0;
    let upcomingCount = 0;
    let upcomingTotal = 0;
    transactions.forEach(transaction => {
        const transactionDate = new Date(transaction.date);
        const state = getTransactionState(transactionDate);
        switch (state) {
            case 'paid':
                paidCount++;
                paidTotal += transaction.amount;
                break;
            case 'dueSoon':
                dueSoonCount++;
                dueSoonTotal += transaction.amount;
                break;
            case 'upcoming':
                upcomingCount++;
                upcomingTotal += transaction.amount;
                break;
        }
    });
    return { paidCount, paidTotal, dueSoonCount, dueSoonTotal, upcomingCount, upcomingTotal };
}

export function getColorOptions (data: Pot[] | Budget[], themeColors: Record<string, string>) {
    // Obtener las claves de colores solo una vez
    const colors = Object.keys(themeColors);
    const takenColors = data.map((value) => value.theme);
    // Función para obtener las opciones de color (disponible o no disponible)
    const getColorOptions = (colors: string[], takenColors: string[]) => {
        return colors.map(color => ({
            color,
            isTaken: takenColors.includes(color)
        }));
    };
    const colorOptions = getColorOptions(colors, takenColors);
    const notUsedColor = colorOptions.find(color => !color.isTaken) || { color: '', isTaken: null };
    const colorName = (color: string) => themeColors[color].replace('bg-', '') || '';
    const colorOptionBg = (color: string) => themeColors[color];

    return { notUsedColor, colorName, colorOptionBg, colorOptions }
}

export function mapCategoryUsage(usedCategories: string[]) {
    const availableBudgetCategories  = ['Entertainment', 'Bills', 'Groceries', 'Dining Out', 'Transportation', 'Personal Care', 'Education', 'Lifestyle', 'Shopping', 'General'];
    return availableBudgetCategories.filter(category => !usedCategories.includes(category));
}