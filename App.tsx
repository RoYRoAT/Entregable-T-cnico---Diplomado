import React, { useState } from 'react';
import { Screen, TripOption } from './types';
import Header from './components/Header';
import HomeScreen from './screens/HomeScreen';
import TripResultsScreen from './screens/TripResultsScreen';
import TripDetailScreen from './screens/TripDetailScreen';
import CarpoolingScreen from './screens/CarpoolingScreen';
import RewardsScreen from './screens/RewardsScreen';
import MenuScreen from './screens/MenuScreen';

export default function App() {
    const [screen, setScreen] = useState<Screen>(Screen.HOME);
    const [history, setHistory] = useState<Screen[]>([Screen.HOME]);
    const [selectedTrip, setSelectedTrip] = useState<TripOption | null>(null);

    const navigateTo = (newScreen: Screen, data?: any) => {
        if (data) {
            if (newScreen === Screen.TRIP_DETAIL) {
                setSelectedTrip(data as TripOption);
            }
        }
        setHistory(prev => [...prev, newScreen]);
        setScreen(newScreen);
    };

    const goBack = () => {
        const newHistory = [...history];
        newHistory.pop();
        const previousScreen = newHistory[newHistory.length - 1] ?? Screen.HOME;
        setHistory(newHistory);
        setScreen(previousScreen);
    };

    const renderScreen = () => {
        switch (screen) {
            case Screen.HOME:
                return <HomeScreen navigateTo={navigateTo} />;
            case Screen.TRIP_RESULTS:
                return <TripResultsScreen navigateTo={navigateTo} />;
            case Screen.TRIP_DETAIL:
                return selectedTrip ? <TripDetailScreen trip={selectedTrip} /> : <p>Error: No hay viaje seleccionado.</p>;
            case Screen.CARPOOLING:
                return <CarpoolingScreen />;
            case Screen.REWARDS:
                return <RewardsScreen />;
            case Screen.MENU:
                return <MenuScreen />;
            case Screen.BICYCLE:
                 return <div className="p-8 text-center">
                    <h2 className="text-2xl font-bold">Rutas y Bicicletas</h2>
                    <p className="mt-4 text-gray-600">Esta sección mostrará información sobre ciclorrutas y bicicletas públicas.</p>
                 </div>;
            default:
                return <HomeScreen navigateTo={navigateTo} />;
        }
    };
    
    const getHeaderTitle = () => {
        switch (screen) {
            case Screen.HOME: return "MoviBogotá";
            case Screen.TRIP_RESULTS: return "Resultados de Viaje";
            case Screen.TRIP_DETAIL: return "Detalle del Viaje";
            case Screen.CARPOOLING: return "Carpooling";
            case Screen.REWARDS: return "Mi Cuenta y Recompensas";
            case Screen.MENU: return "Menú";
            case Screen.BICYCLE: return "Bicicleta";
            default: return "MoviBogotá";
        }
    };

    const isHomeScreen = screen === Screen.HOME;
    
    return (
        <div className="w-full max-w-sm h-[800px] max-h-[90vh] bg-white shadow-2xl rounded-3xl overflow-hidden flex flex-col mx-auto border-8 border-black">
            <Header 
                title={getHeaderTitle()}
                showMenuButton={isHomeScreen}
                onMenuClick={() => navigateTo(Screen.MENU)}
                showBackButton={!isHomeScreen}
                onBack={goBack}
            />
            <main className="flex-grow overflow-y-auto bg-gray-50">
                {renderScreen()}
            </main>
        </div>
    );
}
