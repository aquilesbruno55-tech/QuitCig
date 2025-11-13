import React, { useState, useMemo } from 'react';
import { SettingsProvider, useSettings } from './contexts/SettingsContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import OnboardingScreen from './components/screens/OnboardingScreen';
import HomeScreen from './components/screens/HomeScreen';
import AchievementsScreen from './components/screens/AchievementsScreen';
import GuideScreen from './components/screens/GuideScreen';
import SettingsScreen from './components/screens/SettingsScreen';
import BreathingScreen from './components/screens/BreathingScreen';
import TasksScreen from './components/screens/TasksScreen';
import LoginScreen from './components/screens/LoginScreen';
import RegisterScreen from './components/screens/RegisterScreen';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import { Screen } from './types';

const AppContent: React.FC = () => {
    const { currentUser, loading: authLoading, bypassAuth, setBypassAuth } = useAuth();
    const { settings, loading: settingsLoading, isPristine } = useSettings();
    const [activeScreen, setActiveScreen] = useState<Screen>(Screen.Home);
    const [authView, setAuthView] = useState<'login' | 'register'>('login');

    if (authLoading || settingsLoading) {
        return <div className="flex items-center justify-center h-screen bg-[#6CAEDD] text-white text-2xl font-bold">Loading...</div>;
    }
    
    // Auth Flow: if not logged in and not choosing to be a guest, show auth screens
    if (!currentUser && !bypassAuth) {
        if(isPristine) {
            return <OnboardingScreen />;
        }
        
        if (authView === 'login') {
            return <LoginScreen 
                onSwitchToRegister={() => setAuthView('register')} 
                onContinueAsGuest={() => setBypassAuth(true)} 
            />;
        } else {
            return <RegisterScreen onSwitchToLogin={() => setAuthView('login')} />;
        }
    }

    // Onboarding for new user or guest
    if (isPristine || !settings.quitDate) {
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
        <AuthProvider>
            <SettingsProvider>
                <AppContent />
            </SettingsProvider>
        </AuthProvider>
    );
};

export default App;