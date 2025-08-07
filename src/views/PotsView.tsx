import { useEffect, useState } from "react";
import PotDetails from "../components/Pots/PotDetails";
import ViewHeading from "../components/ViewHeading";
import { useFinanceStore } from "../store";
import { useNavigate } from "react-router-dom";
import AddPotModal from "../components/Pots/AddPotModal";
import { getColorOptions } from "../utils";
import { themeColors } from "../lib";
import AddToPotModal from "../components/Pots/AddToPotModal";
import WithdrawModal from "../components/Pots/WithdrawModal";
import EditPotModal from "../components/Pots/EditPotModal";
import DeletePotModal from "../components/Pots/DeletePotModal";


export default function PotsView() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const { pots, getPots } = useFinanceStore();
    const { notUsedColor } = getColorOptions(pots, themeColors);
    useEffect(() => {
        const fetchData = async() => {
            await getPots();
            setIsLoading(false);
        }
        fetchData();
    }, [getPots]);
    if(isLoading) return <p>Loading...</p>
    return (
        <>
            <div className="flex items-center justify-between">
                <ViewHeading title="Pots" /> 
                <button 
                    type="button" 
                    disabled={!notUsedColor.color}
                    className={`${!notUsedColor.color ? 'opacity-70 cursor-not-allowed' : 'opacity-100 cursor-pointer'} capitalize bg-grey-900 text-white font-bold tracking-wider rounded-lg py-4 md:py-6 px-4 hover:opacity-75 transition-all duration-200`}
                    onClick={() => navigate(location.pathname + '?newPot=true')}
                >+ Add new pot</button>
            </div>
            <section className="mt-8 grid gap-6 xl:grid-cols-2">
                {pots.map(pot => (
                    <PotDetails key={pot.theme} pot={pot}/>
                ))}
            </section>
            <AddPotModal />
            <AddToPotModal />
            <WithdrawModal />
            <EditPotModal />
            <DeletePotModal />
        </>
    )
}
