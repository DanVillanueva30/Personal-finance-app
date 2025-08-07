import { useEffect, useMemo, useState } from "react";
import { formatCurrency, processSummary } from "../utils";
import RecurringBillsDetails from "../components/Recurring Bills/RecurringBillsDetails";
import { useFinanceStore } from "../store";
import ViewHeading from "../components/ViewHeading";

export default function RecurringBillsView() {

  const [isLoading, setIsLoading] = useState(true);
  const recurringBills = useFinanceStore((state) => state.recurringBills);
  const getRecurringBills = useFinanceStore((state) => state.getRecurringBills);

  useEffect(() => {
    const fetchData = async () => {
      await getRecurringBills();
      setIsLoading(false);
    };
    fetchData();
  }, [getRecurringBills]);
  const totalBills = recurringBills.reduce((acc, transaction) => acc + transaction.amount, 0);
  const summary = useMemo(() => processSummary(recurringBills), [recurringBills]);
  if (isLoading) return <p>Loading...</p>
  return (
    <>
      <ViewHeading title="Recurring Bills"/>
      <div className="grid gap-6 md:gap-8 md:grid-cols-2 xl:grid-cols-3 xl:grid-rows-3 mt-6 md:mt-8">
        <div className="bg-grey-900 p-6 flex items-center gap-6 rounded-lg md:px-8 md:flex-col md:items-start md:justify-center xl:py-0">
          <img src="/images/icon-recurring-bills.svg" alt="Recurring bills icon" className=" w-8" />
          <div>
            <p className="text-white">Total Bills</p>
            <p className="text-white font-bold text-4xl mt-4">{formatCurrency(totalBills, 'removeSymbol')}</p>
          </div>
        </div>{/**Total Bills Container */}
        <div className="bg-white px-4 py-6 rounded-lg  md:px-8 xl:col-start-1 xl:col-end-2 xl:row-start-2 xl:row-end-3 xl:max-h-fit">
          <h3 className="text-grey-900 text-xl font-bold mb-6">Summary</h3>
          <div className="space-y-4">
            <p className="border-grey-100 border-b text-grey-500 pb-4 flex items-center justify-between">
              <span>Paid Bills</span>
              <span className="text-grey-900 font-bold">{summary.paidCount} ({formatCurrency(summary.paidTotal, 'removeSymbol')})</span>
            </p>
            <p className="border-grey-100 border-b text-grey-500 pb-4 flex items-center justify-between">
              <span>Total Upcoming</span>
              <span className="text-grey-900 font-bold"> {summary.upcomingCount + summary.dueSoonCount} ({formatCurrency(summary.upcomingTotal + summary.dueSoonTotal, 'removeSymbol')})</span>
            </p>
            <p className="text-red  flex items-center justify-between">
              <span>Due Soon</span>
              <span className="font-bold"> {summary.dueSoonCount} ({formatCurrency(summary.dueSoonTotal, 'removeSymbol')})</span>
            </p>
          </div>
        </div> {/**Summary */}
        <div className="bg-white px-4 py-6 rounded-lg md:col-start-1 md:col-end-3 xl:col-start-2 xl:col-end-4 xl:row-start-1 xl:row-end-4 xl:p-8">
          <RecurringBillsDetails />
        </div>
      </div>
    </>
  )
}
