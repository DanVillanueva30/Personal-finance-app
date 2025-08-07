import { useEffect, useState } from "react";

type DonutChartProps = {
    budgets: {
        spent: number;
        color: string;
        category: string;
        limit: number;
        theme: string;
    }[]
}

export default function DonutChart({ budgets }: DonutChartProps) {
    const sortedData = budgets.sort((a, b) => a.spent - b.spent);
    const totalSpent = budgets.reduce((acc, budget) => acc + Math.abs(budget.spent), 0);
    const totalLimit = budgets.reduce((acc, budget) => acc + budget.limit, 0);
    const [gradientColors, setGradientColors] = useState<string>('');

    // useEffect(() => {
    //     const convertToPercent = (num: number) => Math.round((num / totalSpent) * 100);
    //     const convertToDegrees = (num: number) => Math.round((num / 100) * 360);
    //     const cssString = sortedData.reduce((acc: extendedBudget[], budget, index, array) => {
    //         budget.count = budget.count || 0;
    //         budget.count += array[index - 1]?.count || budget.count;
    //         budget.startValue = array[index - 1]?.count ? array[index - 1]?.count : 0;
    //         budget.endValue = budget.count += Math.abs(budget.spent);
    //         budget.startPercent = convertToPercent(budget.startValue || 0);
    //         budget.endPercent = convertToPercent(budget.endValue);
    //         budget.startDegrees = convertToDegrees(budget.startPercent);
    //         budget.endDegrees = convertToDegrees(budget.endPercent);
    //         acc.push(budget);
    //         return acc;
    //     }, []).map(chart => {
    //         const { theme, startDegrees, endDegrees } = chart;
    //         return ` ${theme} ${startDegrees}deg ${endDegrees}deg`;
    //     }).join();

    //     setGradientColors(cssString);
    // }, [sortedData, totalSpent]);
    useEffect(() => { // Manera mas eficiente de calcular los colores del gradient?
        if(totalSpent === 0) {
            setGradientColors('');
            return;
        }
        const convertToPercert = (num:number) => (num / totalSpent) * 100;
        const convertToDegrees = (percent: number) => (percent / 100) * 360;
        let accumulated = 0;
        const cssString = sortedData.map(budget => {
            const startValue = accumulated;
            const endValue = accumulated + Math.abs(budget.spent);
            accumulated = endValue;
            const startDegrees = convertToDegrees(convertToPercert(startValue));
            const endDegrees = convertToDegrees(convertToPercert(endValue));
            return `${budget.theme} ${startDegrees}deg ${endDegrees}deg`;
        }).join(', ');
        setGradientColors(cssString);
    }, [sortedData, totalSpent])

    return (
        <div className="relative w-60 mx-auto">
            <svg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg' style={{ borderRadius: '100%' }}>
                <foreignObject x='0' y='0' width='100' height='100'>
                    <div
                        className="relative w-full h-full"
                        style={{ background: `conic-gradient(${gradientColors})` }}
                    />
                </foreignObject>
                <circle cx='50' cy='50' r='32' fill='white' />
            </svg>
            <p className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center flex flex-col items-center gap-2 z-10">
                <span className="text-3xl font-bold">${totalSpent}</span>
                <span className="text-grey-500">of ${totalLimit} limit</span>
            </p>
            {/* Gráfica secundaria más pequeña */}
            <div className="absolute inset-0 flex items-center justify-center opacity-85">
                <div className="w-[85%] h-[85%]">
                    <svg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg' style={{ borderRadius: '100%' }}>
                        <foreignObject x='0' y='0' width='100' height='100'>
                            <div
                                className="w-full h-full"
                                style={{ background: `conic-gradient(${gradientColors})` }}
                            />
                        </foreignObject>
                        <circle cx='50' cy='50' r='32' fill='white' />
                    </svg>
                </div>
            </div>
        </div>
    );
}
