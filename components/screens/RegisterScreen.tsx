import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Logo } from '../icons/Logo';
import { UserIcon } from '../icons/UserIcon';
import { MailIcon } from '../icons/MailIcon';
import { LockIcon } from '../icons/LockIcon';

interface RegisterScreenProps {
    onSwitchToLogin: () => void;
}

const RegisterScreen: React.FC<RegisterScreenProps> = ({ onSwitchToLogin }) => {
    const { register } = useAuth();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        
        if (!name || !email || !password) {
            setError('Por favor, preencha todos os campos.');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError('Por favor, insira um e-mail válido.');
            return;
        }

        if (password.length < 6) {
            setError('A senha deve ter pelo menos 6 caracteres.');
            return;
        }
        
        const success = await register(name, email, password);
        if (!success) {
            setError('Este e-mail já está em uso.');
        }
    };

    return (
        <div className="min-h-screen bg-[#6CAEDD] flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-xl text-black">
                <div className="text-center mb-8">
                    <Logo className="h-16 w-16 mx-auto mb-2" />
                    <h1 className="text-3xl font-bold">Criar Conta</h1>
                    <p>Comece sua nova vida hoje.</p>
                </div>

                <form onSubmit={handleRegister} className="space-y-4">
                    <div className="relative">
                        <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                        <input
                            type="text"
                            placeholder="Nome"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full p-3 pl-10 rounded-lg bg-white/30 text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        />
                    </div>
                    <div className="relative">
                        <MailIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                        <input
                            type="email"
                            placeholder="E-mail"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-3 pl-10 rounded-lg bg-white/30 text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        />
                    </div>
                    <div className="relative">
                        <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                        <input
                            type="password"
                            placeholder="Senha (mín. 6 caracteres)"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-3 pl-10 rounded-lg bg-white/30 text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        />
                    </div>
                    
                    {error && <p className="text-red-800 text-sm text-center">{error}</p>}

                    <button type="submit" className="w-full bg-white text-[#6CAEDD] font-bold py-3 rounded-lg hover:bg-gray-100 transition-colors">Criar conta</button>
                </form>
                
                <div className="text-center mt-6">
                    <p className="text-sm">
                        Já tem uma conta?{' '}
                        <button onClick={onSwitchToLogin} className="font-bold text-gray-800 hover:underline">Faça login</button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RegisterScreen;
