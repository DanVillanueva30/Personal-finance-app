import { Fragment, useEffect } from 'react';
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react';
import { useNavigate } from 'react-router-dom';
import { useFinanceStore } from '../../store';

export default function DeleteBudgetModal() {

    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);
    const budgetId = queryParams.get('deleteBudget')!;
    const showModal = budgetId ? true : false;
    const { activeBudget, getUniqueBudget, deleteBudget } = useFinanceStore();

    useEffect(() => { getUniqueBudget(budgetId); }, [getUniqueBudget, budgetId]);
    const handleModal = () => navigate(location.pathname, { replace: true });
    
    const handleDeleteBudget = () => {  
        deleteBudget(budgetId);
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
                                <DialogPanel className="w-full max-w-xl md:max-w-lg transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all py-4 px-6">
                                    <div className='flex items-center justify-between'>
                                        <DialogTitle
                                            as="h3"
                                            className="text-grey-900 capitalize text-2xl font-bold my-5"
                                        >Delete  '{activeBudget?.category}'</DialogTitle>
                                        <button type="button" onClick={handleModal}>
                                            <img src="./images/icon-close-modal.svg" alt="Close Modal icon" />
                                        </button>
                                    </div>
                                    <p className=" text-grey-500 text-sm">Are you sure you want to delete this budget? This action cannot be reversed, and all the data inside it will be removed forever.</p>

                                <div className='mt-8'>
                                    <button 
                                        type="button" 
                                        className='capitalize w-full py-4 rounded-lg bg-red text-white font-medium hover:opacity-80 transition-all duration-300'
                                        onClick={handleDeleteBudget}
                                    >Yes, confirm deletion</button>
                                    <button 
                                        type="button" 
                                        className='capitalize w-full py-4 rounded-lg text-grey-500 font-medium'
                                        onClick={handleModal}
                                    >No, go back</button>
                                </div>
                                </DialogPanel>
                            </TransitionChild>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    )
}
