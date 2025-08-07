import { Control, Controller, FieldErrors, UseFormRegister } from "react-hook-form"
import { PotOrBudgetFormData } from "../../types"
import ColorsListBox from "../ColorsListBox";
import { useFinanceStore } from "../../store";
import { mapCategoryUsage } from "../../utils";

type NewBudgetFormProps = {
    errors: FieldErrors<PotOrBudgetFormData>;
    register: UseFormRegister<PotOrBudgetFormData>;
    control: Control<PotOrBudgetFormData>;
    editBudgetCategory?: string;
}



export default function BudgetForm({  errors, register, control, editBudgetCategory }: NewBudgetFormProps) {
    const budgets = useFinanceStore((state) => state.budgets);
    const usedBudgetCategories  = budgets.map((budget) => budget.category);
    const categoryUsageMap  = mapCategoryUsage(usedBudgetCategories);
    return (
        <>
            <div>
                <label htmlFor="name" className="font-bold text-grey-500 block">Budget Category</label>
                <select
                    {...register('name', {
                        required: 'Budget Category is required',
                    })}
                    className="border border-grey-500 py-2 px-4 w-full rounded-lg cursor-pointer outline-none"
                >
                    <option className={`${editBudgetCategory ? "rounded-lg cursor-pointer" : 'hidden'}`} value={editBudgetCategory}>{editBudgetCategory}</option>
                    {categoryUsageMap.map((category, index) => (
                        <option key={index} value={category} className="rounded-lg cursor-pointer" > {category} </option>
                    ))}
                </select>
            </div>
            <div className="relative">
                <label htmlFor="limit" className="flex justify-between items-center mb-2 ">
                    <span className='font-bold text-grey-500'>Maximum Spend</span>
                    {errors.limit && <span className="text-red text-sm">{errors.limit.message}</span>}
                </label>
                <span className="absolute z-10 text-grey-300 text-sm bottom-3 left-3">$</span>
                <input 
                    type="text" 
                    id="limit" 
                    placeholder="e.g 2000"
                    className="relative border border-grey-500 py-2 pl-8 w-full rounded-lg cursor-pointer outline-none"
                    {...register('limit', {
                        required: 'Maximum Spend is required',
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
                        <ColorsListBox  field={field} data={budgets}/>
                    )}
                />
            </div>
        </>
    )
}
