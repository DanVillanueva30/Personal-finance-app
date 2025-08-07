import {  NavLink } from "react-router-dom";

type NavLinkProps = {
    link: {
        href: string,
        src: string,
        name: string
    }
    isMinimized: boolean;
}
export default function NavigationLink({link, isMinimized}: NavLinkProps) {
    return (
        <NavLink 
            to={link.href} 
            className={({ isActive }) =>
            `xl:flex xl:items-center xl:gap-4 py-4 xl:py-4 transition-all duration-300 ${isMinimized ? 'xl:pl-0 justify-center' : 'xl:pl-8'} ${isActive ? 'bg-beige-100 border-b-[6px] border-green rounded-t-lg xl:border-b-0 xl:border-l-[6px] xl:rounded-t-none xl:rounded-tr-lg xl:rounded-r-lg' : ''}`
        }>
            {({ isActive,}) => (
                <>
                    <img src={link.src} alt={`${link.name} logo`} className={`mx-auto xl:m-0 transition-all duration-300 ${isActive ? 'svg-filter' : ''}`}/>
                    {isMinimized ? (
                        <></>
                    ) : (
                        <p 
                            className={`hidden md:block text-center font-bold pt-2 xl:pt-0 transition-all duration-300 ${isActive ? 'text-grey-900' : 'text-grey-300'}`}
                        >{link.name}</p>
                    )}
                </>
            )}

        </NavLink>
    )
}
