
import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void, boolean, boolean] {
    const [loading, setLoading] = useState(true);
    const [isPristine, setIsPristine] = useState(true);

    const [storedValue, setStoredValue] = useState<T>(() => {
        try {
            const item = window.localStorage.getItem(key);
            if (item) {
                setIsPristine(false);
                return JSON.parse(item);
            }
            return initialValue;
        } catch (error) {
            console.error(error);
            return initialValue;
        }
    });

    useEffect(() => {
        setLoading(true);
        try {
            const item = window.localStorage.getItem(key);
            if (item) {
                setStoredValue(JSON.parse(item));
                setIsPristine(false);
            } else {
                setStoredValue(initialValue);
                setIsPristine(true);
            }
        } catch (error) {
             console.error(error);
             setStoredValue(initialValue);
             setIsPristine(true);
        } finally {
            setLoading(false);
        }
    }, [key]);

    const setValue = (value: T) => {
        try {
            const valueToStore = value instanceof Function ? value(storedValue) : value;
            setStoredValue(valueToStore);
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
            setIsPristine(false);
        } catch (error) {
            console.error(error);
        }
    };

    return [storedValue, setValue, loading, isPristine];
}