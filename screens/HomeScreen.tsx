import React from 'react';
import { Screen } from '../types';
import { SearchIcon, MapIcon, CarpoolIcon, BicycleIcon, UserIcon } from '../components/Icons';

interface HomeScreenProps {
  navigateTo: (screen: Screen) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigateTo }) => {
  const quickAccessItems = [
    { label: 'Planear Viaje', icon: <MapIcon />, color: 'bg-red-500', screen: Screen.TRIP_RESULTS },
    { label: 'Compartir Carro', icon: <CarpoolIcon />, color: 'bg-yellow-400', screen: Screen.CARPOOLING },
    { label: 'Bicicleta', icon: <BicycleIcon />, color: 'bg-green-500', screen: Screen.BICYCLE },
    { label: 'Mi Cuenta', icon: <UserIcon />, color: 'bg-blue-500', screen: Screen.REWARDS },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="p-6 flex-grow">
        <div className="relative mb-8">
          <input
            type="text"
            placeholder="¿A dónde quieres ir?"
            className="w-full pl-10 pr-4 py-3 text-lg border-2 border-gray-200 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <SearchIcon />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 text-center">
          {quickAccessItems.map((item) => (
            <div key={item.label} onClick={() => navigateTo(item.screen)} className="cursor-pointer">
              <div className={`${item.color} text-white w-24 h-24 mx-auto rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform`}>
                <div className="w-12 h-12">{item.icon}</div>
              </div>
              <p className="mt-3 font-semibold text-gray-700">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="text-center p-4 text-gray-500 text-sm">
        Moviéndonos juntos por una Bogotá más sostenible.
      </div>
    </div>
  );
};

export default HomeScreen;
