
import React, { ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
    return (
        <div className={`bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-lg ${className}`}>
            {children}
        </div>
    );
};

export default Card;