
import React, { useState } from 'react';
import { UserProfile, Link, Theme } from '../types';
import { aiSmartDesign } from '../services/geminiService';
import { SparklesIcon } from './icons';
import { THEMES } from '../constants';

interface AIAssistantProps {
    profile: UserProfile;
    links: Link[];
    setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
    setActiveTheme: React.Dispatch<React.SetStateAction<Theme>>;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ profile, links, setProfile, setActiveTheme }) => {
    const [isLoading, setIsLoading] = useState(false);

    const handleSmartDesign = async () => {
        setIsLoading(true);
        try {
            const result = await aiSmartDesign(profile.name, links);
            if (result.bio) {
                setProfile(prev => ({ ...prev, bio: result.bio }));
            }
            if (result.themeName) {
                const newTheme = THEMES.find(t => t.name === result.themeName);
                if (newTheme) {
                    setActiveTheme(newTheme);
                }
            }
        } catch (error) {
            console.error("AI Smart Design failed:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <button
            onClick={handleSmartDesign}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all duration-300 shadow-lg transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {isLoading ? (
                <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Designing...
                </>
            ) : (
                <>
                    <SparklesIcon />
                    AI Smart Designer
                </>
            )}
        </button>
    );
};
