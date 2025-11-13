

import React, { useState, useEffect } from 'react';
import { useSettings } from '../../contexts/SettingsContext';
import { UserSettings } from '../../types';
import Card from '../Card';
import { useAuth } from '../../contexts/AuthContext';

const SettingsScreen: React.FC = () => {
    const { settings, saveSettings } = useSettings();
    const { currentUser, logout } = useAuth();
    const [formData, setFormData] = useState<UserSettings>(settings);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        setFormData(settings);
    }, [settings]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'number' ? parseFloat(value) || 0 : value,
        }));
    };
    
    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({
            ...prev,
            quitDate: new Date(e.target.value).toISOString(),
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        saveSettings(formData);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div>
            <h1 className="text-3xl font-bold text-white text-center mb-6">Ajustes</h1>
            <Card>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Data e Hora que Parou</label>
                        <input
                            type="datetime-local"
                            name="quitDate"
                            value={formData.quitDate ? formData.quitDate.substring(0, 16) : ''}
                            onChange={handleDateChange}
                            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Cigarros por Dia</label>
                        <input
                            type="number"
                            name="cigsPerDay"
                            value={formData.cigsPerDay}
                            onChange={handleInputChange}
                            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Preço do Maço (R$)</label>
                        <input
                            type="number"
                            name="costPerPack"
                            value={formData.costPerPack}
                            onChange={handleInputChange}
                            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Cigarros por Maço</label>
                        <input
                            type="number"
                            name="cigsPerPack"
                            value={formData.cigsPerPack}
                            onChange={handleInputChange}
                            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Meta de Dias</label>
                        <input
                            type="number"
                            name="goalInDays"
                            value={formData.goalInDays}
                            onChange={handleInputChange}
                            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    <button type="submit" className="w-full bg-[#6CAEDD] text-white font-bold py-3 px-4 rounded-lg hover:bg-[#5A9BD3] transition-colors">
                        {saved ? 'Salvo!' : 'Salvar Alterações'}
                    </button>
                </form>
            </Card>
            {currentUser && (
                <div className="mt-6">
                    <Card>
                        <div className="flex items-center justify-between">
                            <p>Logado como <span className="font-semibold">{currentUser.name}</span></p>
                            <button onClick={logout} className="bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition-colors">
                                Sair
                            </button>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
};

export default SettingsScreen;