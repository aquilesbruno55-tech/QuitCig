import React, { useState, useMemo } from 'react';
import { SettingsProvider, useSettings } from './contexts/SettingsContext';
import OnboardingScreen from './components/screens/OnboardingScreen';
import HomeScreen from './components/screens/HomeScreen';
import AchievementsScreen from './components/screens/AchievementsScreen';
import GuideScreen from './components/screens/GuideScreen';
import SettingsScreen from './components/screens/SettingsScreen';
import BreathingScreen from './components/screens/BreathingScreen';
import TasksScreen from './components/screens/TasksScreen';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import { Screen } from './types';

const AppContent: React.FC = () => {
    const { settings, loading } = useSettings();
    const [activeScreen, setActiveScreen] = useState<Screen>(Screen.Home);

    const isFirstTime = useMemo(() => !settings.quitDate, [settings.quitDate]);

    if (loading) {
        return <div className="flex items-center justify-center h-screen bg-[#6CAEDD] text-white text-2xl font-bold">Loading...</div>;
    }

    if (isFirstTime) {
        return <OnboardingScreen />;
    }
    
    const renderScreen = () => {
        switch (activeScreen) {
            case Screen.Home:
                return <HomeScreen />;
            case Screen.Achievements:
                return <AchievementsScreen />;
            case Screen.Guide:
                return <GuideScreen />;
            case Screen.Settings:
                return <SettingsScreen />;
            case Screen.Breathing:
                return <BreathingScreen />;
            case Screen.Tasks:
                return <TasksScreen />;
            default:
                return <HomeScreen />;
        }
    };

    return (
        <div className="min-h-screen bg-[#6CAEDD] flex flex-col text-gray-800">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8 pb-24">
                {renderScreen()}
            </main>
            <BottomNav activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
        </div>
    );
};


const App: React.FC = () => {
    return (
        <SettingsProvider>
            <AppContent />
        </SettingsProvider>
    );
};

export default App;