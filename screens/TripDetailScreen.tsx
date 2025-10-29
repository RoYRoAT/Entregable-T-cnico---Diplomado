import React from 'react';
import { TripOption } from '../types';
import { WalkIcon, CarpoolIcon, TransmiIcon } from '../components/Icons';

interface TripDetailScreenProps {
  trip: TripOption;
}

const TripDetailScreen: React.FC<TripDetailScreenProps> = ({ trip }) => {
  return (
    <div className="flex flex-col h-full">
      <div className="relative">
        <img src="https://picsum.photos/400/200?random=1" alt="Mapa de la ruta" className="w-full h-48 object-cover" />
        <div className="absolute top-4 left-4 bg-white p-2 rounded-full shadow-lg">
          <span className="text-blue-600 font-bold">🔵</span> <span className="text-sm">Origen</span>
        </div>
        <div className="absolute bottom-4 right-4 bg-white p-2 rounded-full shadow-lg">
          <span className="text-red-600 font-bold">🔴</span> <span className="text-sm">Destino</span>
        </div>
      </div>
      
      <div className="flex-grow p-4 space-y-4 overflow-y-auto">
        <h2 className="text-xl font-bold text-gray-800">Indicaciones para {trip.label}</h2>
        
        <div className="flex items-start space-x-4">
            <div className="text-gray-500 pt-1"><WalkIcon /></div>
            <p className="text-gray-700">Camina 200m hasta la parada de TransMilenio.</p>
        </div>
        
        <div className="flex items-start space-x-4">
            <div className="text-red-500 pt-1"><TransmiIcon /></div>
            <p className="text-gray-700">Toma el bus <span className="font-bold">B74</span> hasta la estación Calle 100.</p>
        </div>
        
        <div className="flex items-start space-x-4">
            <div className="text-yellow-500 pt-1"><CarpoolIcon /></div>
            <p className="text-gray-700">Encuéntrate con Carlos P. (conductor) en el punto acordado.</p>
        </div>

        <div className="flex items-start space-x-4">
            <div className="text-gray-500 pt-1"><WalkIcon /></div>
            <p className="text-gray-700">Camina 300m hasta tu destino final.</p>
        </div>
      </div>

      <div className="p-4 bg-white border-t">
        <button className="w-full bg-green-500 text-white font-bold py-3 px-4 rounded-full text-lg shadow-lg hover:bg-green-600 transition-colors">
          Iniciar viaje
        </button>
      </div>
    </div>
  );
};

export default TripDetailScreen;
