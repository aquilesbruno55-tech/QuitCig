import React, { useState } from 'react';
import { useSettings } from '../../contexts/SettingsContext';
import { UserSettings } from '../../types';
import { Logo } from '../icons/Logo';

const OnboardingScreen: React.FC = () => {
    const { saveSettings } = useSettings();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState<Partial<UserSettings>>({
        cigsPerDay: 20,
        cigsPerPack: 20,
        costPerPack: 10,
        goalInDays: 90,
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({ ...prev, [name]: type === 'number' ? parseFloat(value) : value }));
    };
    
    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        // Combine date and current time
        const date = new Date(value);
        const now = new Date();
        date.setHours(now.getHours(), now.getMinutes(), now.getSeconds());
        setFormData(prev => ({...prev, quitDate: date.toISOString() }));
    };

    const nextStep = () => setStep(s => s + 1);
    const prevStep = () => setStep(s => s - 1);

    const handleSubmit = () => {
        const now = new Date();
        const settingsToSave: UserSettings = {
            quitDate: formData.quitDate || now.toISOString(),
            cigsPerDay: formData.cigsPerDay || 20,
            cigsPerPack: formData.cigsPerPack || 20,
            costPerPack: formData.costPerPack || 10,
            goalInDays: formData.goalInDays || 90,
            // FIX: Initialize completedTasks for new user settings.
            completedTasks: [],
        };
        saveSettings(settingsToSave);
    };

    return (
        <div className="min-h-screen bg-[#6CAEDD] flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-xl text-black">
                <div className="text-center mb-6">
                    <Logo className="h-16 w-16 mx-auto mb-2" />
                    <h1 className="text-3xl font-bold">Bem-vindo ao QuitCig!</h1>
                    <p>Vamos começar sua jornada para uma vida sem cigarro.</p>
                </div>

                {step === 1 && (
                    <div className="space-y-4 animate-fade-in">
                        <h2 className="text-xl font-semibold text-center">Quando foi seu último cigarro?</h2>
                        <input
                            type="date"
                            name="quitDate"
                            onChange={handleDateChange}
                            className="w-full p-3 rounded-lg bg-white/30 text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        />
                        <button onClick={nextStep} className="w-full bg-white text-[#6CAEDD] font-bold py-3 rounded-lg hover:bg-gray-100 transition-colors">Próximo</button>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-4 animate-fade-in">
                        <h2 className="text-xl font-semibold text-center">Conte-nos sobre seus hábitos</h2>
                         <div className="space-y-2">
                            <label>Quantos cigarros você fumava por dia?</label>
                            <input type="number" name="cigsPerDay" value={formData.cigsPerDay} onChange={handleInputChange} className="w-full p-3 rounded-lg bg-white/30 text-black focus:outline-none focus:ring-2 focus:ring-blue-300" />
                        </div>
                        <div className="space-y-2">
                            <label>Quanto custa um maço?</label>
                            <input type="number" name="costPerPack" value={formData.costPerPack} onChange={handleInputChange} className="w-full p-3 rounded-lg bg-white/30 text-black focus:outline-none focus:ring-2 focus:ring-blue-300" />
                        </div>
                         <div className="space-y-2">
                            <label>Quantos cigarros vêm no maço?</label>
                            <input type="number" name="cigsPerPack" value={formData.cigsPerPack} onChange={handleInputChange} className="w-full p-3 rounded-lg bg-white/30 text-black focus:outline-none focus:ring-2 focus:ring-blue-300" />
                        </div>
                        <div className="flex justify-between space-x-2">
                            <button onClick={prevStep} className="w-1/2 bg-white/50 text-white font-bold py-3 rounded-lg hover:bg-white/70 transition-colors">Voltar</button>
                            <button onClick={handleSubmit} className="w-1/2 bg-white text-[#6CAEDD] font-bold py-3 rounded-lg hover:bg-gray-100 transition-colors">Começar! 🎉</button>
                        </div>
                    </div>
                )}
            </div>
             <style>{`
                @keyframes fade-in {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in { animation: fade-in 0.5s ease-out; }
            `}</style>
        </div>
    );
};

export default OnboardingScreen;