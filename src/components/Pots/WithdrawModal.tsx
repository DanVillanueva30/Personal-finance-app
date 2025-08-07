import { Fragment, useEffect, useState } from 'react';
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react';
import { useNavigate } from 'react-router-dom';
import { AddToPot } from '../../types';
import { useForm } from 'react-hook-form';
import { useFinanceStore } from '../../store';
import { formatCurrency } from '../../utils';

export default function WithdrawModal() {
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);
    const potId = queryParams.get('withdrawMoney')!;
    const showModal = potId ? true : false;
    const { activePot, getUniquePot, withdrawFromPot } = useFinanceStore();
    const [subtractedAmount, setSubtractedAmount] = useState<string>('');
    const [exceedsTarget, setExceedsTarget] = useState(false);
    useEffect(() => { getUniquePot(potId); }, [getUniquePot, potId]);

    const { register, reset, handleSubmit, formState: { errors } } = useForm<AddToPot>({ defaultValues: { amount: '' } });

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        // Valida que el valor sea un numero entero
        if (/^[1-9]\d*$/.test(value) || value === '') {
            setSubtractedAmount(value);
        } else {
            setSubtractedAmount('');
        }
    }

    const handleModal = () => {
        reset();
        navigate(location.pathname, { replace: true });
        setSubtractedAmount('');
    }
    const handleAddToPot = () => {
        withdrawFromPot(potId, +subtractedAmount);
        handleModal()  
    }
    // Calcular los valores solo si activePot tiene los datos necesarios
    const progressPercentage = activePot?.total && activePot?.limit ? (activePot.total / activePot.limit) * 100 : 0;
    const addedAmountPercentage = activePot?.limit ? (Number(subtractedAmount) / activePot.limit) * 100 : 0;
    const potTotal = activePot?.total && subtractedAmount !== '' ? activePot?.total - Number(subtractedAmount) : activePot?.total || 0;
    const newPercentage = progressPercentage - addedAmountPercentage;
    const isBelowTarget = newPercentage < 0;
    useEffect(() => {
        setExceedsTarget(isBelowTarget);
    }, [isBelowTarget]);
    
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
                                <DialogPanel className="w-full max-w-xl md:max-w-lg transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all pt-4 pb-8 px-6 space-y-5">
                                    <div className='flex items-center justify-between'>
                                        <DialogTitle
                                            as="h3"
                                            className="font-grey-900 capitalize text-2xl font-bold my-5"
                                        >Withdraw from '{activePot?.name || ''}'</DialogTitle>
                                        <button type="button" onClick={handleModal}>
                                            <img src="./images/icon-close-modal.svg" alt="Close Modal icon" />
                                        </button>
                                    </div>
                                    <p className=" text-grey-500 text-sm">Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Phasellus hendrerit. Pellentesque aliquet nibh nec urna. In nisi neque, aliquet.</p>
                                    <div className='pt-4 space-y-3'>
                                        <p className='flex justify-between items-center'>
                                            <span className='text-grey-500'>New Amount</span>
                                            <span className='text-3xl text-grey-900 font-bold'>{formatCurrency(potTotal)}</span>
                                        </p>
                                        <div className='space-y-3'>
                                            <div className="w-full bg-beige-100 rounded-full h-2-5 flex gap-[2px]">
                                                <div
                                                    className="bg-grey-900  h-2.5 rounded-l-full"
                                                    style={{ width: `${newPercentage < 0 ? 0 : newPercentage}%` }}
                                                ></div>
                                                <div
                                                    className='bg-red h-2.5 rounded-r-full'
                                                    style={{ width: `${addedAmountPercentage}%` }}
                                                ></div>
                                            </div>
                                            <p className="flex items-center justify-between">
                                                {addedAmountPercentage > 0 ? (
                                                    <span className="text-red font-bold">{newPercentage.toFixed(2)}%</span>
                                                ) : (
                                                    <span className="text-grey-900">{progressPercentage.toFixed(2)}%</span>
                                                )}

                                                <span className="text-grey-500">
                                                    Target of {formatCurrency(activePot?.limit || 0, 'removeSymbol')}
                                                </span>
                                            </p>
                                        </div>
                                    </div> {/** Progress bar */}
                                    <form
                                        className="space-y-8 relative"
                                        onSubmit={handleSubmit(handleAddToPot)}
                                        noValidate
                                    >
                                        <div className='relative'>
                                            <label htmlFor="amount" className='flex items-center justify-between'>
                                                <span className='text-grey-500 font-bold text-sm'>Amount to Wirhdraw</span>
                                                {errors.amount && <span className='text-red text-sm'>{errors.amount.message}</span>}
                                            </label>
                                            <span className='text-grey-300 text-sm absolute bottom-3 left-4'>$</span>
                                            <span className={`${exceedsTarget ? 'block' : 'hidden'} absolute right-0 text-sm -bottom-[18px] text-red`}>The entered amount exceeds the target limit.</span>
                                            <input
                                                type="text"
                                                id="amount"
                                                onInput={handleInput}
                                                className="border border-grey-500 py-2 pl-10 w-full rounded-lg cursor-pointer outline-none"
                                                {...register('amount', {
                                                    required: 'This field cannot be empty',
                                                    pattern: {
                                                        value: /^[1-9]\d*$/,
                                                        message: 'Only numbers are allowed'
                                                    }
                                                })}
                                            />
                                        </div>
                                        <input
                                            type="submit"
                                            value="Confirm Withdraw"
                                            disabled={exceedsTarget}
                                            className={`bg-grey-900 rounded-lg w-full p-3 tracking-wide text-white font-bold  
                                            transition-colors ${exceedsTarget ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer opacity-100'}`}
                                        />
                                    </form>
                                </DialogPanel>
                            </TransitionChild>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    );
}
