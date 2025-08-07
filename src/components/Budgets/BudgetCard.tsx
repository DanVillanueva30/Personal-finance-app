import { Menu, MenuItems, MenuItem, MenuButton, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { useNavigate } from "react-router-dom";
import { themeColors } from "../../lib";
import { formatCurrency } from "../../utils";
import BudgetTransactions from "./BudgetTransactions";
import { Budget } from "../../types";

type BudgetCardProps = {
    budget: Budget;
    spent: number;
}

export default function BudgetCard({ budget, spent }: BudgetCardProps) {
    const navigate = useNavigate();
    const themeAsId = budget.theme.replace('#', '');
    const budgetColor = themeColors[budget.theme];
    const remaining = Math.abs(spent) > budget.limit ? 0 : budget.limit - Math.abs(spent);
    const progressPercentage = (Math.abs(spent) / budget.limit) * 100;
    return (
        <>
            <div className="bg-white rounded-lg py-6 px-4 space-y-6 xl:p-8">
                <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-3 font-bold md:text-xl">
                        <span className={`w-4 h-4 rounded-full inline-block ${budgetColor}`}></span>
                        {budget.category}
                    </h3>
                    <div className="flex shrink-0 items-center gap-x-6">
                        <Menu as="div" className="relative flex-none">
                            <MenuButton className="-m-2.5 block p-2.5 text-gray-500 hover:text-gray-900">
                                <span className="sr-only">opciones</span>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM18.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                                </svg>
                            </MenuButton>
                            <Transition as={Fragment} enter="transition ease-out duration-100"
                                enterFrom="transform opacity-0 scale-95" enterTo="transform opacity-100 scale-100"
                                leave="transition ease-in duration-75" leaveFrom="transform opacity-100 scale-100"
                                leaveTo="transform opacity-0 scale-95">
                                <MenuItems
                                    className="absolute flex flex-col justify-center right-0 z-10 mt-2 w-28 origin-top-right rounded-lg bg-white py-2 shadow-lg  focus:outline-none"
                                >
                                    <MenuItem>
                                        <button onClick={() => navigate(location.pathname + `?editBudget=${themeAsId}`)}
                                            className='block capitalize px-4 py-1 text-sm leading-6 text-grey-900 border-b border-grey-100'>
                                            edit budget
                                        </button>
                                    </MenuItem>

                                    <MenuItem>
                                        <button onClick={() => navigate(location.pathname + `?deleteBudget=${themeAsId}`)}
                                            className='block capitalize px-4 py-1 text-sm leading-6 text-red'>
                                            delete budget
                                        </button>
                                    </MenuItem>
                                </MenuItems>
                            </Transition>
                        </Menu>
                    </div>
                </div> {/**budget details */}
                <div className="space-y-4">
                    <p>Maximum of {formatCurrency(budget.limit)}</p>
                    <div className="w-full bg-beige-100 rounded-lg h-8 flex items-center">
                        <div
                            className={`${budgetColor} h-6 rounded-lg`}
                            style={{ width: `${remaining === 0 ? `100%` : `${progressPercentage}%`}`  }}
                        ></div>
                    </div>
                    <div className="grid grid-cols-2 h-full ">
                        <div className="flex items-center gap-2">
                            <span className={`w-1 h-full ${budgetColor} rounded-lg block`}></span>
                            <p className="flex flex-col items-start">
                                <span className="text-sm text-grey-500">Spent</span>
                                <span className="font-bold">{formatCurrency(spent, 'removeSymbol')}</span>
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="rounded-lg block w-1 h-full bg-beige-100"></span>
                            <p className="flex flex-col items-start">
                                <span className="text-sm text-grey-500">Remaining</span>
                                <span className="font-bold">{formatCurrency(remaining, 'removeSymbol')}</span>
                            </p>
                        </div>
                    </div> {/**budget summary */}
                    <BudgetTransactions category={budget.category} />
                </div>

            </div>


        </>
    )
}
