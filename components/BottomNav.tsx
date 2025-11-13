import React from 'react';
import { Screen } from '../types';
import { HomeIcon } from './icons/HomeIcon';
import { TrophyIcon } from './icons/TrophyIcon';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { CogIcon } from './icons/CogIcon';
import { LungsIcon } from './icons/LungsIcon';
import { ChecklistIcon } from './icons/ChecklistIcon';


interface BottomNavProps {
    activeScreen: Screen;
    setActiveScreen: (screen: Screen) => void;
}

const NavItem: React.FC<{
    screen: Screen;
    label: string;
    icon: React.ReactElement;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`flex flex-col items-center justify-center flex-1 transition-colors duration-200 ${
            isActive ? 'text-white' : 'text-blue-200 hover:text-white'
        }`}
    >
        {React.cloneElement(icon, { className: 'h-6 w-6 mb-1' })}
        <span className="text-xs">{label}</span>
    </button>
);

const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, setActiveScreen }) => {
    const navItems = [
        { screen: Screen.Home, label: 'Progresso', icon: <HomeIcon /> },
        { screen: Screen.Achievements, label: 'Conquistas', icon: <TrophyIcon /> },
        { screen: Screen.Breathing, label: 'Respire', icon: <LungsIcon /> },
        { screen: Screen.Tasks, label: 'Tarefas', icon: <ChecklistIcon /> },
        { screen: Screen.Guide, label: 'Guia', icon: <BookOpenIcon /> },
        { screen: Screen.Settings, label: 'Ajustes', icon: <CogIcon /> },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-[#5A9BD3] h-16 flex justify-around items-center shadow-lg px-2">
            {navItems.map((item) => (
                <NavItem
                    key={item.screen}
                    screen={item.screen}
                    label={item.label}
                    icon={item.icon}
                    isActive={activeScreen === item.screen}
                    onClick={() => setActiveScreen(item.screen)}
                />
            ))}
        </nav>
    );
};

export default BottomNav;