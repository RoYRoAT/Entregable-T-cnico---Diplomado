import React, { useState } from 'react';
import { CarpoolMatch } from '../types';
import { CalendarIcon, ChatIcon } from '../components/Icons';

interface CarpoolingScreenProps {}

const mockMatches: CarpoolMatch[] = [
    { id: '1', driver: { name: 'Carlos P.', avatarUrl: 'https://picsum.photos/seed/carlos/50/50', rating: 4.8 }, route: 'De Suba a Chapinero', departureTime: 'Salida ~7:30 AM', seatsAvailable: 2 },
    { id: '2', driver: { name: 'Ana M.', avatarUrl: 'https://picsum.photos/seed/ana/50/50', rating: 4.9 }, route: 'De Usaquén al Centro', departureTime: 'Salida ~8:00 AM', seatsAvailable: 1 },
    { id: '3', driver: { name: 'Luis F.', avatarUrl: 'https://picsum.photos/seed/luis/50/50', rating: 4.5 }, route: 'De Engativá a Fontibón', departureTime: 'Salida ~6:45 AM', seatsAvailable: 3 },
];

const CarpoolingScreen: React.FC<CarpoolingScreenProps> = () => {
    const [activeTab, setActiveTab] = useState<'search' | 'publish'>('search');

    return (
        <div className="flex flex-col h-full">
            <div className="p-4 border-b">
                <div className="flex rounded-lg bg-gray-200 p-1">
                    <button 
                        onClick={() => setActiveTab('search')}
                        className={`w-1/2 py-2 rounded-md font-semibold transition-colors ${activeTab === 'search' ? 'bg-blue-500 text-white shadow' : 'text-gray-600'}`}>
                        Buscar viaje
                    </button>
                    <button 
                        onClick={() => setActiveTab('publish')}
                        className={`w-1/2 py-2 rounded-md font-semibold transition-colors ${activeTab === 'publish' ? 'bg-blue-500 text-white shadow' : 'text-gray-600'}`}>
                        Publicar viaje
                    </button>
                </div>
            </div>

            {activeTab === 'search' && (
                <div className="flex-grow overflow-y-auto">
                    <div className="p-4 flex items-center space-x-2 border-b">
                        <CalendarIcon />
                        <span className="font-semibold text-gray-700">Fecha:</span>
                        <input type="text" defaultValue="Hoy, 29 Oct" className="flex-grow p-1 rounded bg-gray-100" />
                    </div>
                    <div className="p-4 space-y-3">
                        {mockMatches.map(match => (
                            <div key={match.id} className="bg-white rounded-lg shadow p-3 flex items-center space-x-3">
                                <img src={match.driver.avatarUrl} alt={match.driver.name} className="w-14 h-14 rounded-full" />
                                <div className="flex-grow">
                                    <p className="font-bold text-gray-800">{match.driver.name} <span className="font-normal text-yellow-500">{match.driver.rating}★</span></p>
                                    <p className="text-sm text-gray-600">{match.route}</p>
                                    <p className="text-xs text-gray-500">{match.departureTime} - {match.seatsAvailable} cupos libres</p>
                                </div>
                                <button className="p-2 text-blue-500 rounded-full hover:bg-blue-100">
                                    <ChatIcon />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            
            {activeTab === 'publish' && (
                <div className="p-6 text-center text-gray-600">
                    <h3 className="text-lg font-semibold mb-4">Publica tu viaje</h3>
                    <p>Aquí irá un formulario para que ofrezcas los cupos en tu carro.</p>
                </div>
            )}
        </div>
    );
};

export default CarpoolingScreen;
