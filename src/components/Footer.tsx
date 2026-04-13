import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="fixed bottom-0 left-0 z-20 w-full mt-96 bg-white border-t border-default shadow-sm md:flex md:items-center md:justify-between p-2 md:p-6">
            <span className="text-sm text-body sm:text-center">© 2026 <a href="https://flowbite.com/" className="hover:underline">Vite + React</a>. All Rights Reserved.
            </span>
            <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-body">
                <li>
                    <a href="mailto:estherblem@gmail.com" className="hover:underline">Contact</a>
                </li>
            </ul>
        </footer>
    );
};

export default Footer;
