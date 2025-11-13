
import React from 'react';
import { Logo } from './icons/Logo';

const Header: React.FC = () => {
    return (
        <header className="py-6 text-center text-white">
            <div className="flex justify-center items-center mb-2">
                <Logo className="h-16 w-16" />
                <h1 className="text-5xl font-bold ml-4">QuitCig</h1>
            </div>
            <p className="text-lg font-light">Um novo fôlego, um novo começo.</p>
        </header>
    );
};

export default Header;
