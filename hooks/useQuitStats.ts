
import { useState, useEffect } from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { QuitStats } from '../types';

export const useQuitStats = (): QuitStats | null => {
    const { settings } = useSettings();
    const [stats, setStats] = useState<QuitStats | null>(null);

    useEffect(() => {
        if (!settings.quitDate) return;

        const quitDate = new Date(settings.quitDate);

        const intervalId = setInterval(() => {
            const now = new Date();
            const diff = now.getTime() - quitDate.getTime();

            if (diff < 0) return;

            const secondsRaw = Math.floor(diff / 1000);
            const minutesRaw = Math.floor(secondsRaw / 60);
            const hoursRaw = Math.floor(minutesRaw / 60);
            const daysRaw = Math.floor(hoursRaw / 24);
            
            const totalDays = diff / (1000 * 60 * 60 * 24);

            const cigsNotSmoked = (settings.cigsPerDay / (24 * 60 * 60 * 1000)) * diff;
            const costPerCig = settings.costPerPack / settings.cigsPerPack;
            const moneySaved = cigsNotSmoked * costPerCig;

            const lifeGainedInMinutesTotal = cigsNotSmoked * 11;
            const lifeGainedDays = Math.floor(lifeGainedInMinutesTotal / (60 * 24));
            const lifeGainedHours = Math.floor((lifeGainedInMinutesTotal % (60 * 24)) / 60);
            const lifeGainedMinutes = Math.floor(lifeGainedInMinutesTotal % 60);
            
            const progressPercentage = Math.min((totalDays / settings.goalInDays) * 100, 100);

            setStats({
                days: daysRaw,
                hours: hoursRaw % 24,
                minutes: minutesRaw % 60,
                seconds: secondsRaw % 60,
                totalDays: totalDays,
                moneySaved: moneySaved,
                lifeGained: {
                    days: lifeGainedDays,
                    hours: lifeGainedHours,
                    minutes: lifeGainedMinutes,
                },
                progressPercentage: progressPercentage
            });
        }, 1000);

        return () => clearInterval(intervalId);
    }, [settings]);

    return stats;
};
