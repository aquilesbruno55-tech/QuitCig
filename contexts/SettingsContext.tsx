import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserSettings } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface SettingsContextType {
    settings: UserSettings;
    saveSettings: (newSettings: UserSettings) => void;
    loading: boolean;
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
});

export const useSettings = () => useContext(SettingsContext);

export const SettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [storedSettings, setStoredSettings, loading] = useLocalStorage<UserSettings>('userSettings', defaultSettings);
    const [settings, setSettings] = useState<UserSettings>(defaultSettings);

    useEffect(() => {
        if (!loading) {
            setSettings(storedSettings);
        }
    }, [storedSettings, loading]);

    const saveSettings = (newSettings: UserSettings) => {
        setStoredSettings(newSettings);
        setSettings(newSettings);
    };

    return (
        <SettingsContext.Provider value={{ settings, saveSettings, loading }}>
            {children}
        </SettingsContext.Provider>
    );
};