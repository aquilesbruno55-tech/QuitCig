import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Logo } from '../icons/Logo';
import { MailIcon } from '../icons/MailIcon';
import { LockIcon } from '../icons/LockIcon';

interface LoginScreenProps {
    onSwitchToRegister: () => void;
    onContinueAsGuest: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onSwitchToRegister, onContinueAsGuest }) => {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!email || !password) {
            setError('Por favor, preencha todos os campos.');
            return;
        }
        const success = await login(email, password);
        if (!success) {
            setError('E-mail ou senha inválidos.');
        }
    };

    return (
        <div className="min-h-screen bg-[#6CAEDD] flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-xl text-black">
                <div className="text-center mb-8">
                    <Logo className="h-16 w-16 mx-auto mb-2" />
                    <h1 className="text-3xl font-bold">Login</h1>
                    <p>Acesse sua jornada.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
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
                            placeholder="Senha"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-3 pl-10 rounded-lg bg-white/30 text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        />
                    </div>
                    
                    {error && <p className="text-red-800 text-sm text-center">{error}</p>}

                    <button type="submit" className="w-full bg-white text-[#6CAEDD] font-bold py-3 rounded-lg hover:bg-gray-100 transition-colors">Entrar</button>
                </form>
                
                <div className="text-center mt-4">
                    <button onClick={() => alert('Função de recuperação de senha não implementada.')} className="text-sm text-gray-800 hover:underline">Esqueceu a senha?</button>
                </div>
                
                <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-400"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white/0 text-gray-800">ou</span>
                    </div>
                </div>

                <div className="space-y-3">
                    <button onClick={onSwitchToRegister} className="w-full bg-white/50 text-white font-bold py-3 rounded-lg hover:bg-white/70 transition-colors">Criar conta</button>
                    <button onClick={onContinueAsGuest} className="w-full bg-transparent border-2 border-white text-white font-bold py-3 rounded-lg hover:bg-white/20 transition-colors">Continuar como convidado</button>
                </div>
            </div>
        </div>
    );
};

export default LoginScreen;
