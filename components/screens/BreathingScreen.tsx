import React, { useState, useEffect, useMemo } from 'react';
import Card from '../Card';

const BreathingScreen: React.FC = () => {
    const [duration, setDuration] = useState(0); // in seconds
    const [isRunning, setIsRunning] = useState(false);
    const [timeLeft, setTimeLeft] = useState(0);
    const [cycleTime, setCycleTime] = useState(0);

    const TOTAL_CYCLE_DURATION = 14; // 4s inhale + 4s hold + 6s exhale

    useEffect(() => {
        if (!isRunning || timeLeft <= 0) {
            if (isRunning) { // Timer finished
                setIsRunning(false);
                setDuration(0);
            }
            return;
        }

        const interval = setInterval(() => {
            setTimeLeft(t => t - 1);
            setCycleTime(t => (t + 1) % TOTAL_CYCLE_DURATION);
        }, 1000);

        return () => clearInterval(interval);
    }, [isRunning, timeLeft]);

    const { phaseText, animationName, circleText } = useMemo(() => {
        if (!isRunning) return { phaseText: 'Escolha a duração', animationName: 'paused', circleText: '' };
        if (cycleTime < 4) {
            return { phaseText: 'Inspire profundamente...', animationName: 'inhale', circleText: 'Inspire' };
        } else if (cycleTime < 8) {
            return { phaseText: 'Segure o ar.', animationName: 'hold', circleText: 'Segure' };
        } else {
            return { phaseText: 'Expire lentamente...', animationName: 'exhale', circleText: 'Expire' };
        }
    }, [isRunning, cycleTime]);

    const startBreathing = (minutes: number) => {
        const seconds = minutes * 60;
        setDuration(seconds);
        setTimeLeft(seconds);
        setCycleTime(0);
        setIsRunning(true);
    };

    const stopBreathing = () => {
        setIsRunning(false);
        setDuration(0);
    };
    
    const restartBreathing = () => {
        if(duration > 0) {
           setTimeLeft(duration);
           setCycleTime(0);
           setIsRunning(true);
        }
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    return (
        <div className="text-center">
            <style>{`
                @keyframes inhale {
                    from { transform: scale(0.6); }
                    to { transform: scale(1); }
                }
                @keyframes exhale {
                    from { transform: scale(1); }
                    to { transform: scale(0.6); }
                }
                .breathing-circle {
                    animation-duration: 4s;
                    animation-timing-function: ease-in-out;
                    animation-fill-mode: forwards;
                }
                .animate-inhale { animation-name: inhale; }
                .animate-hold { transform: scale(1); }
                .animate-exhale { animation-name: exhale; animation-duration: 6s; }
            `}</style>

            <h1 className="text-3xl font-bold text-white mb-6">Respiração Guiada</h1>
            
            {!isRunning && duration === 0 ? (
                <Card>
                    <h2 className="text-xl font-semibold mb-4 text-gray-700">Selecione a duração do exercício</h2>
                    <div className="flex justify-center space-x-4">
                        <button onClick={() => startBreathing(1)} className="bg-white text-[#6CAEDD] font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors">1 Min</button>
                        <button onClick={() => startBreathing(3)} className="bg-white text-[#6CAEDD] font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors">3 Mins</button>
                        <button onClick={() => startBreathing(5)} className="bg-white text-[#6CAEDD] font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors">5 Mins</button>
                    </div>
                </Card>
            ) : (
                <div className="flex flex-col items-center justify-center space-y-8 h-[60vh]">
                    <div className="relative w-64 h-64 flex items-center justify-center">
                        <div className="absolute inset-0 bg-white/20 rounded-full"></div>
                        <div className={`breathing-circle w-full h-full bg-white rounded-full transition-transform duration-1000 ${animationName}`} style={{ transform: animationName === 'paused' ? 'scale(0.6)' : undefined }}></div>
                         <span className="absolute text-2xl font-bold text-[#6CAEDD]">{circleText}</span>
                    </div>
                    <p className="text-2xl text-white font-semibold h-8">{phaseText}</p>
                    <p className="text-4xl text-white font-bold">{formatTime(timeLeft)}</p>
                    <div className="flex space-x-4">
                       <button onClick={stopBreathing} className="bg-white/50 text-white font-bold py-2 px-5 rounded-lg hover:bg-white/70 transition-colors">Voltar</button>
                       <button onClick={restartBreathing} className="bg-white text-[#6CAEDD] font-bold py-2 px-5 rounded-lg hover:bg-gray-100 transition-colors">Reiniciar</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BreathingScreen;