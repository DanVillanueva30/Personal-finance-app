import { formatCurrency } from "../../../utils";

type RecurringBillStatusProps ={
    status: string;
    totalAmount: number;
    borderColor: string;
}

export default function RecurringBillStatus({status, totalAmount, borderColor}: RecurringBillStatusProps) {
    return (
        <div className={`bg-beige-100 py-6 px-4 rounded-xl flex justify-between items-center border-l-[5px] ${borderColor}`}>
            <p className='text-grey-500 '>{status}</p>
            <p className='font-bold'>{formatCurrency(totalAmount, 'removeSymbol')}</p>
        </div>
    )
}
