import React, { useState, useEffect, useMemo } from 'react';
import { useQuitStats } from '../../hooks/useQuitStats';
import Card from '../Card';
import ProgressBar from '../ProgressBar';
import { ClockIcon } from '../icons/ClockIcon';
import { MoneyIcon } from '../icons/MoneyIcon';
import { HeartIcon } from '../icons/HeartIcon';
import { MOTIVATIONAL_QUOTES, ACHIEVEMENTS } from '../../constants';
import AchievementModal from '../AchievementModal';
import { Achievement } from '../../types';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useSettings } from '../../contexts/SettingsContext';

const StatCard: React.FC<{ icon: React.ReactElement; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <Card className="flex flex-col items-center text-center">
        {icon}
        <h3 className="text-lg font-semibold mt-2 mb-1 text-gray-700">{title}</h3>
        {children}
    </Card>
);

const HomeScreen: React.FC = () => {
    const stats = useQuitStats();
    const { settings } = useSettings();
    const [quote, setQuote] = useState('');
    const [unlockedAchievement, setUnlockedAchievement] = useState<Achievement | null>(null);
    const [shownAchievements, setShownAchievements] = useLocalStorage<number[]>('shownAchievements', []);

    useEffect(() => {
        setQuote(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]);
    }, []);

    const newAchievement = useMemo(() => {
        if (!stats) return null;

        const unlocked = ACHIEVEMENTS.filter(ach => {
            if (shownAchievements.includes(ach.id)) return false;

            // Task-based achievements
            if (ach.id === 10) { // 5 tasks
                return settings.completedTasks.length >= 5;
            }
            if (ach.id === 11) { // Week 1 tasks
                const weekOneTasks = [1, 2, 3, 4, 5, 6, 7];
                return weekOneTasks.every(day => settings.completedTasks.includes(day));
            }

            // Day-based achievements
            return stats.totalDays >= ach.days;
        });
        
        const newAchievementsToShow = unlocked.filter(ach => !shownAchievements.includes(ach.id));

        return newAchievementsToShow.length > 0 ? newAchievementsToShow[0] : null;

    }, [stats, shownAchievements, settings.completedTasks]);

    useEffect(() => {
        if (newAchievement) {
            setUnlockedAchievement(newAchievement);
        }
    }, [newAchievement]);

    const handleCloseModal = () => {
        if (unlockedAchievement) {
            setShownAchievements([...shownAchievements, unlockedAchievement.id]);
            setUnlockedAchievement(null);
        }
    };

    if (!stats) {
        return <div className="text-center text-white">Calculando seu progresso...</div>;
    }

    return (
        <div className="space-y-6">
            {unlockedAchievement && <AchievementModal achievement={unlockedAchievement} onClose={handleCloseModal} />}
            <Card className="text-center">
                <p className="text-lg italic text-gray-600">"{quote}"</p>
            </Card>

            <Card>
                <h2 className="text-xl font-bold text-center mb-4">Seu Progresso Atual</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                        <p className="text-4xl font-bold">{stats.days}</p>
                        <p className="text-sm text-gray-500">Dias</p>
                    </div>
                    <div>
                        <p className="text-4xl font-bold">{stats.hours}</p>
                        <p className="text-sm text-gray-500">Horas</p>
                    </div>
                    <div>
                        <p className="text-4xl font-bold">{stats.minutes}</p>
                        <p className="text-sm text-gray-500">Minutos</p>
                    </div>
                    <div>
                        <p className="text-4xl font-bold">{stats.seconds}</p>
                        <p className="text-sm text-gray-500">Segundos</p>
                    </div>
                </div>
            </Card>

            <div className="grid md:grid-cols-3 gap-6">
                <StatCard icon={<MoneyIcon className="h-10 w-10 text-green-500" />} title="Dinheiro Economizado">
                    <p className="text-3xl font-bold text-green-600">R${stats.moneySaved.toFixed(2)}</p>
                </StatCard>
                <StatCard icon={<HeartIcon className="h-10 w-10 text-red-500" />} title="Vida Recuperada">
                    <p className="text-2xl font-bold text-red-600">
                        {stats.lifeGained.days > 0 && `${stats.lifeGained.days}d `}
                        {`${stats.lifeGained.hours}h ${stats.lifeGained.minutes}m`}
                    </p>
                </StatCard>
                 <StatCard icon={<ClockIcon className="h-10 w-10 text-blue-500" />} title="Cigarros Evitados">
                    <p className="text-3xl font-bold text-blue-600">
                        {Math.floor(stats.moneySaved / (10/20))}
                    </p>
                </StatCard>
            </div>
            
            <Card>
                <h2 className="text-lg font-semibold mb-2 text-center">Meta: {settings.goalInDays} dias</h2>
                <ProgressBar progress={stats.progressPercentage} />
                <p className="text-center text-sm mt-2 text-gray-600">{stats.progressPercentage.toFixed(1)}% completo</p>
            </Card>
        </div>
    );
};

export default HomeScreen;