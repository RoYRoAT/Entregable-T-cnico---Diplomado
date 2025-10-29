import React from 'react';
import { Badge, Reward } from '../types';
import { LeafIcon } from '../components/Icons';

interface RewardsScreenProps {}

const mockBadges: Badge[] = [
    { id: '1', name: 'Commuter Bronze', description: '10 viajes sostenibles', icon: '🥉', unlocked: true },
    { id: '2', name: 'Ciclista Nivel 1', description: '5 viajes en bicicleta', icon: '🚴‍♂️', unlocked: true },
    { id: '3', name: 'Eco-Héroe Plata', description: '50 viajes sostenibles', icon: '🥈', unlocked: false },
];

const mockRewards: Reward[] = [
    { id: '1', name: 'Pasaje de TransMilenio gratis', cost: 50, icon: '🎫' },
    { id: '2', name: 'Descuento en tienda ecológica', cost: 100, icon: '🛍️' },
    { id: '3', name: 'Café gratis en Juan Valdez', cost: 120, icon: '☕' },
];

const RewardsScreen: React.FC<RewardsScreenProps> = () => {
    return (
        <div className="flex flex-col h-full bg-gray-50">
            <div className="p-6 bg-yellow-400 text-center text-white">
                <LeafIcon className="w-12 h-12 mx-auto" />
                <p className="text-lg mt-2">Mis EcoPuntos</p>
                <p className="text-5xl font-bold">120</p>
            </div>

            <div className="flex-grow overflow-y-auto p-4">
                <section className="mb-6">
                    <h3 className="font-bold text-lg mb-3 text-gray-700">Mis Insignias</h3>
                    <div className="flex space-x-4 overflow-x-auto pb-2">
                        {mockBadges.map(badge => (
                            <div key={badge.id} className={`flex-shrink-0 w-28 text-center p-3 rounded-lg ${badge.unlocked ? 'bg-white shadow' : 'bg-gray-200 opacity-60'}`}>
                                <span className="text-4xl">{badge.icon}</span>
                                <p className="font-semibold text-sm mt-1">{badge.name}</p>
                                <p className="text-xs text-gray-500">{badge.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h3 className="font-bold text-lg mb-3 text-gray-700">Catálogo de Recompensas</h3>
                    <div className="space-y-3">
                        {mockRewards.map(reward => (
                            <div key={reward.id} className="bg-white rounded-lg shadow p-3 flex items-center">
                                <span className="text-2xl mr-4">{reward.icon}</span>
                                <div className="flex-grow">
                                    <p className="font-semibold">{reward.name}</p>
                                    <p className="text-sm text-yellow-600 font-bold">{reward.cost} EcoPuntos</p>
                                </div>
                                <button className="bg-blue-500 text-white font-semibold px-4 py-1.5 rounded-full text-sm hover:bg-blue-600">
                                    Reclamar
                                </button>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default RewardsScreen;
