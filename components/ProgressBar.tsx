
import React from 'react';

interface ProgressBarProps {
    progress: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
    const safeProgress = Math.max(0, Math.min(100, progress));
    return (
        <div className="w-full bg-blue-200 rounded-full h-4 overflow-hidden">
            <div
                className="bg-green-400 h-4 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${safeProgress}%` }}
            ></div>
        </div>
    );
};

export default ProgressBar;