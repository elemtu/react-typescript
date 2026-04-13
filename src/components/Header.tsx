import React, { useState } from 'react';
import type { HeaderProps, NavItemType } from '../types/headerTypes';
import { Link } from 'react-router-dom';

const Header: React.FC<HeaderProps> = ({ navItems }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleClick = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="header-container pb-10">
            <nav className="bg-white fixed w-full z-20 top-0 start-0 border-b border-default">
                <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                    <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                        <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">Home</span>
                    </a>
                    <button 
                    data-collapse-toggle="navbar-default" 
                    type="button" 
                    onClick={handleClick}
                    className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary" aria-controls="navbar-default" aria-expanded="false">
                        <span className="sr-only">Open main menu</span>
                        <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M5 7h14M5 12h14M5 17h14" /></svg>
                    </button>
                    <div className={`w-full md:block md:w-auto ${isMenuOpen ? 'block' : 'hidden'}`} id="navbar-default">
                        <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border capitalize border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
                            {navItems.map((item) => (
                                <li key={item.id}>
                                    <Link to={item.path} className="nav-item">{item.label}</Link>
                                </li>                                
                            ))}
                        </ul>
                    </div>
                </div>
            </nav>

               
            {/* Example of a dynamic element based on authentication state */}
            {/* <div classNameName="auth-status">
                {isAuthenticated ? <span>Welcome User!</span> : <span>Please Log In</span>}
            </div> */}
        </header>
    );
};

export default Header;
