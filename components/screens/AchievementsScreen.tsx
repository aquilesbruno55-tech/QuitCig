

import React from 'react';
import Card from '../Card';
import { ACHIEVEMENTS } from '../../constants';
import { TrophyIcon } from '../icons/TrophyIcon';
import { useQuitStats } from '../../hooks/useQuitStats';

const AchievementsScreen: React.FC = () => {
    const stats = useQuitStats();
    const totalDays = stats ? stats.totalDays : 0;

    return (
        <div>
            <h1 className="text-3xl font-bold text-white text-center mb-6">Suas Conquistas</h1>
            <div className="space-y-4">
                {ACHIEVEMENTS.map(ach => {
                    const isUnlocked = totalDays >= ach.days;
                    return (
                        <Card key={ach.id} className={`transition-all duration-300 ${isUnlocked ? 'bg-white' : 'bg-white/50 opacity-70'}`}>
                            <div className="flex items-center">
                                <div className={`p-3 rounded-full mr-4 ${isUnlocked ? 'bg-yellow-400' : 'bg-gray-300'}`}>
                                    <TrophyIcon className={`h-8 w-8 ${isUnlocked ? 'text-white' : 'text-gray-500'}`} />
                                </div>
                                <div>
                                    <h2 className={`text-lg font-bold ${isUnlocked ? 'text-gray-800' : 'text-gray-500'}`}>{ach.title}</h2>
                                    <p className={`text-sm ${isUnlocked ? 'text-gray-600' : 'text-gray-400'}`}>Requer {ach.days} dia{ach.days > 1 ? 's' : ''} sem fumar.</p>
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
};

export default AchievementsScreen;