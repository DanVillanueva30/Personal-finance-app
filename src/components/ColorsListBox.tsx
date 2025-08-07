import { Listbox, ListboxButton, ListboxOptions, ListboxOption } from "@headlessui/react";
import { ControllerRenderProps } from "react-hook-form"
import { Budget, Pot, PotOrBudgetFormData } from "../types";
import { getColorOptions } from "../utils";
import { themeColors } from "../lib";

type ColorsListBoxProps = {
    field: ControllerRenderProps<PotOrBudgetFormData>;
    data: Pot[] | Budget[];
}
export default function ColorsListBox({ field, data }: ColorsListBoxProps) {
    const { colorName, colorOptionBg, colorOptions } = getColorOptions(data, themeColors);
    return (
        <Listbox value={String(field.value)} onChange={field.onChange}>

            {({ open }) => (
                <>
                    <ListboxButton className="w-full border border-grey-500 rounded-lg py-2 px-4 flex items-center gap-6 relative">
                        <span className={`w-4 h-4 rounded-full ${colorOptionBg(String(field.value))}`}></span>
                        <span className='capitalize'>{colorName(String(field.value))}</span>
                        <img src="/images/icon-caret-down.svg" alt="Caret icon" className={`absolute right-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                    </ListboxButton>
                    <ListboxOptions anchor="bottom" className="absolute overflow-y-auto max-h-60 w-10/12 md:w-3/5 xl:w-[35%] bottom-0  [--anchor-gap:20px] rounded-lg shadow-2xl border-grey-100">
                        {colorOptions.map(({ color, isTaken }) => (
                            <ListboxOption key={color} value={color} disabled={isTaken} className="capitalize bg-white w-full border-b border-b-grey-100 py-3 px-4 flex justify-between items-center cursor-pointer hover:font-bold transition-all duration-300">
                                <p className={` ${isTaken ? 'opacity-60' : 'opacity-100'} flex items-center gap-4`}>
                                    <span className={`${colorOptionBg(color)} w-4 h-4 rounded-full`}></span>
                                    <span>{colorName(color)}</span>
                                </p>
                                <span className="text-grey-500 text-sm">{isTaken && 'Already used'}</span>
                            </ListboxOption>
                        ))}
                    </ListboxOptions>
                </>
            )}
        </Listbox>
    )
}
