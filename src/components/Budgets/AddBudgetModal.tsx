import { Fragment, useEffect, useMemo } from 'react';
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react';
import { useNavigate } from 'react-router-dom';
import { PotOrBudgetFormData } from '../../types';
import { useForm } from 'react-hook-form';
import { useFinanceStore } from '../../store';
import { getColorOptions, mapCategoryUsage  } from '../../utils';
import { themeColors } from '../../lib';
import BudgetForm from './BudgetForm';

export default function AddBudgetModal() {
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);
    const newBudget = queryParams.get('newBudget');
    const showModal = newBudget ? true : false;
    const { budgets, createNewBudget } = useFinanceStore();
    const { notUsedColor } = useMemo(() => getColorOptions(budgets, themeColors), [budgets]);
    const initialValues : PotOrBudgetFormData = {
        name: mapCategoryUsage(budgets.map((budget) => budget.category))[0],
        limit: 0,
        theme: notUsedColor.color
    };
    const { register, reset, handleSubmit, control, formState: { errors } } = useForm({defaultValues: initialValues});

    // Actualiza los valores predeterminados del formulario cuando los budgets cambian.
    useEffect(() => {
        reset({
            name: mapCategoryUsage(budgets.map((budget) => budget.category))[0],
            limit: 0,
            theme: notUsedColor.color,
        });
    }, [budgets, notUsedColor, reset]);

    const handleCreateBudget = (data: PotOrBudgetFormData) => {
        createNewBudget(data);
        reset();
        navigate(location.pathname, { replace: true });
    }
    const handleModal = () => {
        reset();
        navigate(location.pathname, { replace: true });
    }
    return (
        <>
            <Transition appear show={showModal} as={Fragment}>
                <Dialog as="div" className="relative z-10" onClose={handleModal}>
                    <TransitionChild
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-grey-900/60" />
                    </TransitionChild>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center px-4 text-center">
                            <TransitionChild
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <DialogPanel className="w-full max-w-xl md:max-w-lg transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all pt-4 pb-8 px-6">
                                    <div className='flex items-center justify-between'>
                                        <DialogTitle 
                                            as="h3"
                                            className="text-grey-900 capitalize text-2xl font-bold my-5"
                                        >Add new budget</DialogTitle>
                                        <button type="button" onClick={handleModal}>
                                            <img src="./images/icon-close-modal.svg" alt="Close Modal icon" />
                                        </button>
                                    </div>
                                    <p className=" text-grey-500 text-sm">Choose a category to set a spending budget. These categories can help you monitor spending.</p>

                                    <form
                                        className="space-y-4 mt-4 relative"
                                        onSubmit={handleSubmit(handleCreateBudget)}
                                        noValidate
                                    >
                                        <BudgetForm register={register} errors={errors} control={control}/>
                                        <input
                                            type="submit"
                                            value="Add Budget"
                                            className="bg-grey-900 rounded-lg w-full p-3 tracking-wide text-white font-bold cursor-pointer 
                                            transition-colors"
                                        />
                                    </form>
                                </DialogPanel>
                            </TransitionChild>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    )
}
