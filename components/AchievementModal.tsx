
import React from 'react';
import { Achievement } from '../types';
import { TrophyIcon } from './icons/TrophyIcon';

interface AchievementModalProps {
  achievement: Achievement;
  onClose: () => void;
}

const AchievementModal: React.FC<AchievementModalProps> = ({ achievement, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-2xl p-8 text-center max-w-sm w-full shadow-2xl transform scale-100 animate-scale-in">
        <TrophyIcon className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Conquista Desbloqueada!</h2>
        <p className="text-xl text-yellow-500 font-semibold mb-4">{achievement.title}</p>
        <p className="text-gray-600 mb-6">{achievement.message}</p>
        <button
          onClick={onClose}
          className="bg-[#6CAEDD] text-white font-bold py-2 px-6 rounded-full hover:bg-[#5A9BD3] transition-colors"
        >
          Continuar
        </button>
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scale-in {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .animate-scale-in { animation: scale-in 0.3s ease-out; }
      `}</style>
    </div>
  );
};

export default AchievementModal;