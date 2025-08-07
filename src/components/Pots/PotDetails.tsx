import { useMemo, Fragment } from "react";
import { Menu, MenuButton, MenuItems, MenuItem, Transition } from "@headlessui/react";
import { Pot } from "../../types";
import { formatCurrency } from "../../utils";
import { themeColors } from "../../lib";
import { useNavigate } from "react-router-dom";
type PotDetailsProps = {
  pot: Pot;
};

export default function PotDetails({ pot }: PotDetailsProps) {
  const navigate = useNavigate();
  // Calcula el porcentaje de progreso
  const progressPercentage = (pot.total / pot.limit) * 100;
  const potThemeColor = themeColors[pot.theme];
  const themeAsId = pot.theme.replace('#', '');
  const disableAddToPot = useMemo(() => pot.total === pot.limit, [pot]);
  const disableWithdraw = useMemo(() => pot.total === 0, [pot]);
  return (
    <>
      <div className="bg-white rounded-lg py-6 px-4 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-3 font-bold">
            <span className={`w-4 h-4 rounded-full inline-block ${potThemeColor}`}></span>
            {pot.name}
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
                    <button onClick={() => navigate(location.pathname + `?editPot=${themeAsId}`)}
                      className='block capitalize px-4 py-1 text-sm leading-6 text-grey-900 border-b border-grey-100'>
                      edit pot
                    </button>
                  </MenuItem>
                  
                  <MenuItem>
                    <button onClick={() => navigate(location.pathname + `?deletePot=${themeAsId}`)}
                      className='block capitalize px-4 py-1 text-sm leading-6 text-red'>
                      delete pot
                    </button>
                  </MenuItem>
                </MenuItems>
              </Transition>
            </Menu>
          </div>
        </div>
        <div className="space-y-2">
          <p className="flex items-center justify-between">
            <span className="text-grey-500 ">Total Saved</span>
            <span className="text-grey-900 font-bold text-2xl">
              {formatCurrency(pot.total, 'removeSymbol')}
            </span>
          </p>
          {/* Barra de progreso personalizada */}
          <div className="w-full bg-beige-100 rounded-full h-2-5">
            <div
              className={`${potThemeColor} h-2.5 rounded-full`}
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <p className="flex items-center justify-between">
            <span className="text-grey-900">{progressPercentage.toFixed(2)}%</span>
            <span className="text-grey-500">
              Target of {formatCurrency(pot.limit, 'removeSymbol')}
            </span>
          </p>
        </div>
        <div className="grid grid-cols-2 items-center gap-4 max-h-full">
          <button
            type="button"
            disabled={disableAddToPot}
            className={`font-bold bg-beige-100 rounded-lg p-4 capitalize h-full hover:border hover:border-grey-900 hover:bg-white  ${disableAddToPot ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={() => navigate(location.pathname + `?addToPot=${themeAsId}`)}
          >
            + Add money
          </button>
          <button
            type="button"
            disabled={disableWithdraw}
            className={`font-bold bg-beige-100 rounded-lg p-4 capitalize h-full ${disableWithdraw ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={() => navigate(location.pathname + `?withdrawMoney=${themeAsId}`)}

          >
            Withdraw
          </button>
        </div>
      </div>
    </>
  );
}
