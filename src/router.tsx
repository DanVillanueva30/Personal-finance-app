import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import OverviewView from "./views/OverviewView";
import TransactionsView from "./views/TransactionsView";
import BudgetsView from "./views/BudgetsView";
import PotsView from "./views/PotsView";
import RecurringBillsView from "./views/RecurringBillsView";


export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={ <AppLayout /> }>
                    <Route path="/" index element={ <OverviewView /> }/>
                    <Route path="/transactions" element={ <TransactionsView /> }/>
                    <Route path="/budgets" element={ <BudgetsView /> }/>
                    <Route path="/pots" element={ <PotsView /> }/>
                    <Route path="/recurring-bills" element={ <RecurringBillsView /> }/>
                </Route>
            </Routes>
        </BrowserRouter>
    )
}
