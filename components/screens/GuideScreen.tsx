

import React, { useState } from 'react';
import Card from '../Card';
import { GUIDE_CONTENT } from '../../constants';

const GuideItem: React.FC<{ title: string; content: string[] }> = ({ title, content }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Card className="overflow-hidden">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full text-left flex justify-between items-center"
            >
                <h2 className="text-lg font-bold text-gray-800">{title}</h2>
                <span className={`transform transition-transform duration-300 text-gray-800 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>▼</span>
            </button>
            <div
                className={`transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 mt-4' : 'max-h-0'}`}
                style={{ overflow: 'hidden' }}
            >
                <div className="space-y-2 text-gray-600">
                    {content.map((p, index) => <p key={index}>{p}</p>)}
                </div>
            </div>
        </Card>
    );
};


const GuideScreen: React.FC = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold text-white text-center mb-6">Guia Para Parar de Fumar</h1>
            <div className="space-y-4">
                {GUIDE_CONTENT.map((section, index) => (
                    <GuideItem key={index} title={section.title} content={section.content} />
                ))}
            </div>
        </div>
    );
};

export default GuideScreen;