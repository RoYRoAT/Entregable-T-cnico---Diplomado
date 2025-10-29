import React from 'react';
import { Screen, TransportMode, TripOption } from '../types';
import { WalkIcon, BusIcon, TransmiIcon, CarpoolIcon, BicycleIcon, LeafIcon } from '../components/Icons';

interface TripResultsScreenProps {
  navigateTo: (screen: Screen, data?: any) => void;
}

const mockTripOptions: TripOption[] = [
  { id: 'a', label: 'Opción A', modes: [TransportMode.TRANSMI], duration: 45, cost: 2950, co2Saving: 1.5 },
  { id: 'b', label: 'Opción B', modes: [TransportMode.CARPOOL, TransportMode.WALK], duration: 35, cost: 8000, co2Saving: 0.5 },
  { id: 'c', label: 'Opción C', modes: [TransportMode.BIKE, TransportMode.BUS], duration: 55, cost: 2500, co2Saving: 2.0 },
];

const ModeIcon: React.FC<{ mode: TransportMode }> = ({ mode }) => {
    switch (mode) {
        case TransportMode.WALK: return <WalkIcon />;
        case TransportMode.BUS: return <BusIcon />;
        case TransportMode.TRANSMI: return <TransmiIcon />;
        case TransportMode.CARPOOL: return <CarpoolIcon />;
        case TransportMode.BIKE: return <BicycleIcon />;
        default: return null;
    }
}

const TripResultsScreen: React.FC<TripResultsScreenProps> = ({ navigateTo }) => {
  return (
    <div className="p-4 space-y-4">
      {mockTripOptions.map((option, index) => (
        <div 
          key={option.id} 
          onClick={() => navigateTo(Screen.TRIP_DETAIL, option)}
          className="bg-white rounded-lg shadow-md p-4 flex items-center space-x-4 cursor-pointer hover:shadow-xl transition-shadow"
        >
          <div className="flex-shrink-0">
            <div className={`w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-700`}>
              {option.label.split(' ')[1]}
            </div>
          </div>
          <div className="flex-grow">
            <div className="flex items-center space-x-2 mb-2">
              {option.modes.map((mode, i) => <span key={i} className="text-gray-600"><ModeIcon mode={mode} /></span>)}
            </div>
            <div className="flex justify-between items-baseline text-sm text-gray-600">
              <span>🕒 {option.duration} min</span>
              <span>💵 ${option.cost.toLocaleString('es-CO')}</span>
              <span className="flex items-center text-green-600 font-semibold">
                <LeafIcon /> -{option.co2Saving} kg
              </span>
            </div>
          </div>
          <div className="text-gray-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TripResultsScreen;
