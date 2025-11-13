import React from 'react';
import Card from '../Card';
import { DAILY_TASKS } from '../../constants';
import { useQuitStats } from '../../hooks/useQuitStats';
import { useSettings } from '../../contexts/SettingsContext';

const TasksScreen: React.FC = () => {
    const stats = useQuitStats();
    const { settings, saveSettings } = useSettings();
    const totalDays = stats ? Math.floor(stats.totalDays) : 0;

    const availableTasks = DAILY_TASKS.filter(task => task.day <= totalDays + 1);

    const handleCompleteTask = (day: number) => {
        if (settings.completedTasks.includes(day)) return;
        const newCompletedTasks = [...settings.completedTasks, day];
        saveSettings({ ...settings, completedTasks: newCompletedTasks });
    };

    return (
        <div>
            <h1 className="text-3xl font-bold text-white text-center mb-6">Tarefas do Dia</h1>
            {availableTasks.length > 0 ? (
                <div className="space-y-4">
                    {availableTasks.map(task => {
                        const isUnlocked = totalDays + 1 >= task.day;
                        const isCompleted = settings.completedTasks.includes(task.day);
                        const Icon = task.icon;

                        return (
                            <Card key={task.day} className={`transition-all duration-300 ${isUnlocked ? 'bg-white' : 'bg-white/50 opacity-70'}`}>
                                <div className="flex items-center">
                                    <div className={`p-3 rounded-full mr-4 ${isCompleted ? 'bg-green-400' : (isUnlocked ? 'bg-blue-300' : 'bg-gray-300')}`}>
                                        <Icon className={`h-8 w-8 text-white`} />
                                    </div>
                                    <div className="flex-grow">
                                        <h2 className={`text-lg font-bold ${isUnlocked ? 'text-gray-800' : 'text-gray-500'}`}>{task.title}</h2>
                                        <p className={`text-sm ${isUnlocked ? 'text-gray-600' : 'text-gray-400'}`}>{task.description}</p>
                                    </div>
                                    {isUnlocked && (
                                        <button
                                            onClick={() => handleCompleteTask(task.day)}
                                            disabled={isCompleted}
                                            className={`ml-4 px-4 py-2 rounded-lg font-semibold text-white transition-colors ${
                                                isCompleted ? 'bg-green-500 cursor-default' : 'bg-[#6CAEDD] hover:bg-[#5A9BD3]'
                                            }`}
                                        >
                                            {isCompleted ? 'Feito!' : 'Concluir'}
                                        </button>
                                    )}
                                </div>
                            </Card>
                        );
                    })}
                </div>
            ) : (
                <Card className="text-center text-gray-600">
                    <p>Continue sua jornada! Novas tarefas aparecerão a cada dia.</p>
                </Card>
            )}
        </div>
    );
};

export default TasksScreen;