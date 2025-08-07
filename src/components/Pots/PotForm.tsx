import { useFinanceStore } from "../../store";
import { FieldErrors, UseFormRegister, Control, Controller } from 'react-hook-form';
import { PotOrBudgetFormData } from '../../types';
import ColorsListBox from '../ColorsListBox';
import { useEffect, useState } from "react";

type PotFormProps = {
    errors: FieldErrors<PotOrBudgetFormData>;
    register: UseFormRegister<PotOrBudgetFormData>;
    control: Control<PotOrBudgetFormData>;
    initialName?: string;
};

export default function PotForm({ errors, register, control, initialName = '' }: PotFormProps) {
    const pots = useFinanceStore((state) => state.pots);
    const maxCharacters = 30
    const [remainingCharacters, setRemainingCharacters] = useState(maxCharacters);
    
    useEffect(() => { setRemainingCharacters(maxCharacters - initialName.length ) }, [initialName]);

    const handleChar = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        const characters = value.trim().length; // Obtener la longitud del valor del input
        setRemainingCharacters(maxCharacters - characters); // Restar la longitud del valor
    }
    return (
        <>
            <div>
                <label htmlFor="name" className="flex justify-between items-center mb-2">
                    <span className='font-bold text-grey-500'>Pot name</span>
                    {errors.name && <span className="text-red text-sm">{errors.name.message}</span>}
                </label>
                <input
                    type="text"
                    id="name"
                    onInput={handleChar}
                    maxLength={maxCharacters}
                    className="border border-grey-500 py-2 px-4 w-full rounded-lg cursor-pointer outline-none"
                    {...register('name', {
                        required: 'Pot name is required',
                        pattern: {
                            value: /\S+/,
                            message: 'Pot name cannot be just spaces',
                        },
                    })}
                />
                <span className="text-grey-300 font-sm flex justify-end mt-1 mb-3">{remainingCharacters} characters left</span>
            </div>
            <div className="relative">
                <label htmlFor="limit" className="flex justify-between items-center mb-2 ">
                    <span className='font-bold text-grey-500'>Target</span>
                    {errors.limit && <span className="text-red text-sm">{errors.limit.message}</span>}
                </label>
                <span className="absolute z-10 text-grey-300 text-sm bottom-3 left-3">$</span>
                <input
                    type="text"
                    id="limit"
                    className="relative border border-grey-500 py-2 pl-8 w-full rounded-lg cursor-pointer outline-none"
                    {...register('limit', {
                        required: 'Target is required',
                        pattern: {
                            value: /^[1-9]\d*$/,
                            message: 'invalid value'
                        }
                    })}
                />
            </div>
            <div className='relative'>
                <label htmlFor="theme" className="block font-bold text-grey-500 mb-2">Theme</label>
                <Controller
                    name="theme"
                    control={control}
                    render={({ field }) => (
                        <ColorsListBox  field={field} data={pots}/>
                    )}
                />
            </div>
        </>
    );
}
