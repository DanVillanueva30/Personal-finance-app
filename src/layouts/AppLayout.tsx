import { Outlet } from "react-router-dom";
import NavigationLink from "../components/NavigationLink";
import { useState } from "react";

const navIcons = [
    {
        href: '/',
        src: '/images/icon-nav-overview.svg',
        name: 'Overview'
    },
    {
        href: '/transactions',
        src: '/images/icon-nav-transactions.svg',
        name: 'Transactions'
    },
    {
        href: '/budgets',
        src: '/images/icon-nav-budgets.svg',
        name: 'Budgets'
    },
    {
        href: '/pots',
        src: '/images/icon-nav-pots.svg',
        name: 'Pots'
    },
    {
        href: '/recurring-bills',
        src: '/images/icon-nav-recurring-bills.svg',
        name: 'Recurring bills'
    }
]

export default function AppLayout() {
    const [isMinimized, setIsMinimized] = useState(false);

    return (
        <div className={`relative flex flex-col-reverse min-h-screen xl:grid transition-all duration-300 ${isMinimized ? 'grid-cols-10' : 'grid-cols-5'}`}>
            <header className="fixed bottom-0 left-0 right-0 z-10 xl:relative bg-grey-900 rounded-t-xl xl:flex flex-col justify-between xl:py-8 transition-all duration-300 xl:rounded-tl-none xl:rounded-br-xl">
                <div>
                    <div className={`hidden xl:block transition-all duration-300 xl:pb-20 ${isMinimized ? 'mx-auto' : 'xl:px-8'}`}>
                        {isMinimized ? (
                            <img src="/images/logo-small.svg" alt="Finance app logo" className="mx-auto"/>
                        ) : (
                            <img src="/images/logo-large.svg" alt="Finance app logo" />
                        )}
                    </div>

                    <nav className="grid grid-cols-5 items-center gap-4 pt-4 px-6 md:px-8 xl:grid-cols-none xl:grid-rows-5 xl:px-4 xl:pt-0 xl:pl-0 transition-all duration-300">
                        {navIcons.map((link) => (
                            <NavigationLink key={link.name} link={link} isMinimized={isMinimized} />
                        ))}
                    </nav>
                </div>

                <button
                    type="button"
                    className="hidden xl:flex items-center gap-4 cursor-pointer transition-all duration-300"
                    onClick={() => setIsMinimized(!isMinimized)}
                >
                    <img src="/images/icon-minimize-menu.svg" alt="Arrow icon" className={`${isMinimized ? 'rotate-180 mx-auto' : 'xl:pl-8 mx-0'}`} />
                    <p className={`${isMinimized ? 'hidden' : 'text-grey-300'}`}>Minimize Menu</p>
                </button>
            </header>

            <main className={`bg-beige-100 h-full px-4 md:px-8 col-start-2 transition-all duration-300 min-h-svh pt-6 pb-24 md:pb-36  ${isMinimized ? 'col-end-11' : 'col-end-6'}`}>
                <Outlet />
            </main>
        </div>
    );
}
