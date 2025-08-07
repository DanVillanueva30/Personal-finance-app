import { Transition, Dialog, TransitionChild, DialogPanel, DialogTitle } from "@headlessui/react";
import { Fragment, useEffect, useMemo } from "react";
import PotForm from "./PotForm";
import { useNavigate } from "react-router-dom";
import { useFinanceStore } from "../../store";
import { useForm } from "react-hook-form";
import { PotOrBudgetFormData } from "../../types";
import { getColorOptions } from "../../utils";
import { themeColors } from "../../lib";

export default function EditPotModal() {
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);
    const potId = queryParams.get('editPot')!;
    const showModal = potId ? true : false;
    const { pots, activePot, getUniquePot, editPot } = useFinanceStore();
    const { notUsedColor } = useMemo(() => getColorOptions(pots, themeColors), [pots]);
    
    useEffect(() => { getUniquePot(potId); }, [getUniquePot, potId]);
    const initialValues: PotOrBudgetFormData = {
        name: activePot?.name || '',
        limit: 0, 
        theme: notUsedColor.color
    };
    const { register, handleSubmit, reset, control, formState: { errors } } = useForm({ defaultValues: initialValues});
    useEffect(() => {
        if (activePot) {
            reset({
                name: activePot.name,
                limit: activePot.limit, 
                theme: activePot.theme
            });
        }
    }, [activePot, reset]);

    const handleModal = () => {
        reset();
        navigate(location.pathname, { replace: true });
    }

    const handleEditPot = (data: PotOrBudgetFormData) => {
        editPot(potId, data);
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
                                        >Edit Pot</DialogTitle>
                                        <button type="button" onClick={handleModal}>
                                            <img src="./images/icon-close-modal.svg" alt="Close Modal icon" />
                                        </button>
                                    </div>
                                    <p className=" text-grey-500 text-sm">If your saving targets change, feel free to update your pots.</p>

                                    <form
                                        className="space-y-4 mt-4 relative"
                                        onSubmit={handleSubmit(handleEditPot)}
                                        noValidate
                                    >
                                        <PotForm register={register} errors={errors} control={control} initialName={initialValues.name}/>
                                        <input
                                            type="submit"
                                            value="Save Changes"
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
