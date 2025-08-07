import { Link } from 'react-router-dom';
import { useFinanceStore } from '../../../store';
import { processSummary } from '../../../utils';
import RecurringBillStatus from './RecurringBillStatus';

export default function RecurringSummary({item}: {item: string}) {
    const { recurringBills } = useFinanceStore();
    const recurringSummary = processSummary(recurringBills);
    const { dueSoonTotal, paidTotal, upcomingTotal } = recurringSummary;

    return (
        <section className={`px-4 py-6 bg-white rounded-xl md:p-8  ${item} xl:py-0 xl:flex xl:flex-col xl:justify-center`}>
            <div className="flex justify-between items-center mb-4 md:mb-8">
                <h2 className="font-bold text-2xl">Recurring Bills</h2>
                <Link to="/recurring-bills" className="flex items-center gap-3">
                    <span className="text-grey-500 capitalize">See details</span>
                    <img src="/images/icon-caret-right.svg" alt="Caret icon" />
                </Link>
            </div>
            <div className='space-y-4'>
                <RecurringBillStatus status='Paid Bills' totalAmount={paidTotal} borderColor='border-l-green'/>
                <RecurringBillStatus status='Total Upcoming' totalAmount={upcomingTotal} borderColor='border-l-yellow'/>
                <RecurringBillStatus status='Due Soon' totalAmount={dueSoonTotal} borderColor='border-l-cyan'/>
            </div>
        </section>
    )
}
