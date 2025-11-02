
import React from 'react';
import { UserType } from '../types';
import { CreatorIcon, DeveloperIcon, PersonalIcon } from './icons';

interface UserTypeSelectorProps {
    onSelect: (type: UserType) => void;
}

const selectionOptions = [
    {
        type: 'creator' as UserType,
        icon: <CreatorIcon />,
        title: 'For Creators / Influencers',
        description: 'Grow your followers, collaborations, and brand presence.',
        examples: ['Instagram', 'Snapchat', 'YouTube', 'Personal Work'],
        color: 'from-pink-500 to-orange-400',
    },
    {
        type: 'developer' as UserType,
        icon: <DeveloperIcon />,
        title: 'For Developers / Techies',
        description: 'Showcase your portfolio, network, and open-source projects.',
        examples: ['Achievements / Project', 'Twitter / LinkedIn', 'GitHub Profile', 'Portfolio / Resume'],
        color: 'from-sky-500 to-indigo-500',
    },
    {
        type: 'personal' as UserType,
        icon: <PersonalIcon />,
        title: 'For Personal Use',
        description: 'A clean and simple digital hub for your online identity.',
        examples: ['Instagram', 'Facebook', 'Snapchat', 'Email Me'],
        color: 'from-emerald-500 to-lime-600',
    }
];

export const UserTypeSelector: React.FC<UserTypeSelectorProps> = ({ onSelect }) => {
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col items-center justify-center p-4">
            <div className="text-center mb-10">
                 <div className="flex items-center justify-center gap-2 mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                        <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                    </svg>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome to SmartLink</h2>
                </div>
                <p className="text-lg text-gray-600 dark:text-gray-400">How will you use your page? Choose a starting point.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full max-w-6xl">
                {selectionOptions.map(opt => (
                    <div 
                        key={opt.type} 
                        className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 flex flex-col items-center text-center transform hover:scale-105 transition-transform duration-300 cursor-pointer"
                        onClick={() => onSelect(opt.type)}
                    >
                        <div className={`text-white p-4 rounded-full bg-gradient-to-br ${opt.color} mb-6`}>
                            {opt.icon}
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{opt.title}</h2>
                        <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow">{opt.description}</p>
                        <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-300 mb-8">
                            {opt.examples.map(ex => (
                                <li key={ex} className="flex items-center gap-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                    {ex}
                                </li>
                            ))}
                        </ul>
                        <button 
                            className={`w-full font-bold py-3 px-4 rounded-lg text-white bg-gradient-to-r ${opt.color} hover:brightness-110 transition-all duration-200 shadow-lg`}
                        >
                           Get Started
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};
