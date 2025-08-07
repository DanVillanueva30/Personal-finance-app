import { Link } from "react-router-dom";
import { useFinanceStore } from "../../store"
import { formatCurrency } from "../../utils";
import { themeColors } from "../../lib";


export default function PotsSummary({item}: {item: string}) {
    const  { pots } = useFinanceStore();
    
    const totalSaved = pots.reduce((acc, pot) => acc + pot.total, 0);
    const potTheme = (theme: string) => themeColors[theme];
    return (
        <section className={`px-4 py-6 bg-white rounded-xl md:p-8  ${item}`}>
            <div className="flex justify-between items-center mb-4 md:mb-8">
                <h2 className="font-bold text-2xl">Pots</h2>
                <Link to="/pots" className="flex items-center gap-3">
                    <span className="text-grey-500 capitalize">See details</span>
                    <img src="/images/icon-caret-right.svg" alt="Caret icon" />
                </Link>
            </div>
            <div className="space-y-6 md:grid md:grid-cols-5 md:gap-6 items-center md:space-y-0">
                <div className="bg-beige-100 rounded-xl px-4 py-8 flex items-center gap-4 col-start-1 col-end-3 md:h-fit md:p-6">
                    <img src="/images/icon-pot.svg" alt="Pot icon" />
                    <div className="space-y-2">
                        <p className="text-grey-500 capitalize">Total saved</p>
                        <p className="font-bold text-2xl">{formatCurrency(totalSaved, 'removeSymbol')}</p>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-y-5 col-start-3 col-end-6">
                    {pots.map(pot => (
                        <div className="flex items-center gap-3" key={pot.theme}>
                            <span className={`w-[5px] h-12 rounded-t-lg rounded-b-lg ${potTheme(pot.theme)}`}></span>
                            <div>
                                <p className="text-grey-500 truncate text-sm">{pot.name}</p>
                                <p className="font-bold">{formatCurrency(pot.total, 'removeSymbol')}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
