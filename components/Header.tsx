import React from 'react';
import { MenuIcon, BackIcon } from './Icons';

interface HeaderProps {
    title: string;
    showBackButton?: boolean;
    onBack?: () => void;
    showMenuButton?: boolean;
    onMenuClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ title, showBackButton, onBack, showMenuButton, onMenuClick }) => {
    return (
        <header className="bg-red-600 text-white p-4 flex items-center justify-between shadow-md sticky top-0 z-10">
            <div className="w-10">
                {showBackButton && (
                    <button onClick={onBack} className="p-2 -ml-2">
                        <BackIcon />
                    </button>
                )}
                 {showMenuButton && (
                    <button onClick={onMenuClick} className="p-2 -ml-2">
                        <MenuIcon />
                    </button>
                )}
            </div>
            <h1 className="text-xl font-bold text-center absolute left-1/2 -translate-x-1/2">{title}</h1>
            <div className="w-10"></div>
        </header>
    );
};

export default Header;
