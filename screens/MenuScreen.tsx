import React from 'react';
import { AlertIcon, AirQualityIcon, NewsIcon, SettingsIcon } from '../components/Icons';

interface MenuScreenProps {}

const MenuScreen: React.FC<MenuScreenProps> = () => {
    const menuItems = [
        { label: 'Reportar Incidencias', icon: <AlertIcon />, action: () => alert('Ir a Reportar Incidencias') },
        { label: 'Estado Ambiental', icon: <AirQualityIcon />, action: () => alert('Ir a Estado Ambiental') },
        { label: 'Noticias de Movilidad', icon: <NewsIcon />, action: () => alert('Ir a Noticias de Movilidad') },
        { label: 'Configuración', icon: <SettingsIcon />, action: () => alert('Ir a Configuración') },
    ];

    return (
        <div className="bg-yellow-400 h-full p-4 flex flex-col">
           <div className="flex items-center mb-8">
               <img src="https://picsum.photos/seed/user/60/60" alt="User Avatar" className="w-16 h-16 rounded-full border-2 border-white"/>
               <div className="ml-4">
                   <p className="font-bold text-lg text-gray-800">Usuario Activo</p>
                   <p className="text-sm text-gray-700">ver perfil</p>
               </div>
           </div>
           <nav className="flex flex-col space-y-2">
                {menuItems.map(item => (
                    <button 
                        key={item.label}
                        onClick={item.action}
                        className="flex items-center p-3 rounded-lg text-left text-gray-800 hover:bg-yellow-500 transition-colors"
                    >
                        <span className="mr-4">{item.icon}</span>
                        <span className="font-semibold text-lg">{item.label}</span>
                    </button>
                ))}
           </nav>
        </div>
    );
};

export default MenuScreen;
