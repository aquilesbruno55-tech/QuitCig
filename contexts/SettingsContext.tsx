import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserSettings } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAuth } from './AuthContext';

interface SettingsContextType {
    settings: UserSettings;
    saveSettings: (newSettings: UserSettings) => void;
    loading: boolean;
    isPristine: boolean;
}

const defaultSettings: UserSettings = {
    quitDate: null,
    cigsPerDay: 20,
    cigsPerPack: 20,
    costPerPack: 10,
    goalInDays: 90,
    completedTasks: [],
};

const SettingsContext = createContext<SettingsContextType>({
    settings: defaultSettings,
    saveSettings: () => {},
    loading: true,
    isPristine: true,
});

export const useSettings = () => useContext(SettingsContext);

export const SettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { currentUser } = useAuth();
    const storageKey = currentUser ? `userSettings_${currentUser.email}` : 'userSettings';
    
    const [storedSettings, setStoredSettings, loading, isPristine] = useLocalStorage<UserSettings>(storageKey, defaultSettings);
    const [settings, setSettings] = useState<UserSettings>(defaultSettings);
    
    useEffect(() => {
        if (!loading) {
            setSettings(storedSettings);
        }
    }, [storedSettings, loading]);
    
    // When user changes, we need to reload settings. useLocalStorage handles this via key change.
    useEffect(() => {
        setSettings(storedSettings);
    }, [currentUser, storedSettings]);

    const saveSettings = (newSettings: UserSettings) => {
        setStoredSettings(newSettings);
        setSettings(newSettings);
    };

    return (
        <SettingsContext.Provider value={{ settings, saveSettings, loading, isPristine }}>
            {children}
        </SettingsContext.Provider>
    );
};