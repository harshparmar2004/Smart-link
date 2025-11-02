

import React from 'react';
import { UserProfile, Link, Theme } from '../types';

interface PreviewProps {
    profile: UserProfile;
    links: Link[];
    theme: Theme;
    showFrame?: boolean;
}

const Sparkle: React.FC<{ style: React.CSSProperties }> = ({ style }) => (
    <div className="absolute text-pink-400" style={style}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z" />
        </svg>
    </div>
);

const GlitchText: React.FC<{ children: React.ReactNode, className?: string, as?: 'h2' | 'p' }> = ({ children, className, as = 'p' }) => {
    const Component = as;
    return (
        <Component className={`relative ${className}`}>
            <span aria-hidden="true" className="absolute inset-0 text-green-300/80 animate-glitchTop" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 33%, 0 33%)' }}>{children}</span>
            {children}
            <span aria-hidden="true" className="absolute inset-0 text-red-500/80 animate-glitchBottom" style={{ clipPath: 'polygon(0 66%, 100% 66%, 100% 100%, 0 100%)' }}>{children}</span>
        </Component>
    );
};


const ThemeEffects: React.FC<{ theme: Theme }> = ({ theme }) => {
    switch (theme.id) {
        case 'oceanic-depth':
            return (
                 <>
                    <div 
                        className="absolute bottom-0 left-0 w-[200%] h-32 opacity-30" 
                        style={{
                            animation: 'wave 10s cubic-bezier(0.36, 0.45, 0.63, 0.53) infinite',
                            background: 'url(\'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 100" preserveAspectRatio="none"><path d="M 0 50 Q 100 20, 200 50 T 400 50 T 600 50 T 800 50 V 100 H 0 Z" fill="%2300B4D8" /></svg>\')',
                            backgroundRepeat: 'repeat-x',
                            backgroundSize: 'contain',
                        }}
                    />
                     <div 
                        className="absolute bottom-0 left-0 w-[200%] h-40 opacity-20" 
                        style={{
                            animation: 'wave 15s cubic-bezier(0.36, 0.45, 0.63, 0.53) -.125s infinite reverse',
                            background: 'url(\'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 100" preserveAspectRatio="none"><path d="M 0 50 Q 100 80, 200 50 T 400 50 T 600 50 T 800 50 V 100 H 0 Z" fill="%230077B6" /></svg>\')',
                            backgroundRepeat: 'repeat-x',
                            backgroundSize: 'contain',
                        }}
                    />
                </>
            );
        case 'digital-diva':
            return (
                <>
                    <Sparkle style={{ top: '10%', left: '15%', transform: 'scale(0.6)', animation: 'aiPulse 4s infinite 1s' }} />
                    <Sparkle style={{ top: '25%', left: '80%', transform: 'scale(0.8)', animation: 'aiPulse 3s infinite 0.5s' }} />
                    <Sparkle style={{ top: '80%', left: '10%', transform: 'scale(0.7)', animation: 'aiPulse 5s infinite 2s' }} />
                    <Sparkle style={{ top: '90%', left: '90%', transform: 'scale(0.9)', animation: 'aiPulse 3.5s infinite 1.5s' }} />
                </>
            );
        case 'neon-grid':
            return (
                <div className="absolute inset-0 opacity-30 overflow-hidden mix-blend-soft-light">
                    <div className="absolute top-1/2 left-1/2 w-[150vmin] h-[150vmin] -translate-x-1/2 -translate-y-1/2">
                        <div 
                            className="absolute w-full h-full rounded-full animate-spin [animation-duration:20s]"
                            style={{
                                background: 'conic-gradient(from 90deg at 50% 50%, #d946ef 0%, #3b82f6 50%, #d946ef 100%)',
                                filter: 'blur(100px)'
                            }}
                        />
                    </div>
                </div>
            );
        default:
            return null;
    }
}

export const Preview: React.FC<PreviewProps> = ({ profile, links, theme, showFrame = true }) => {
    const bgStyle: React.CSSProperties = theme.backgroundUrl ? { backgroundImage: theme.backgroundUrl } : {};
    
    let themeClasses = `bg-gradient-to-br ${theme.gradient} ${theme.textColor} ${theme.containerClass || ''}`;

    const profileImage = (
      <img 
        src={profile.profilePicture || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name)}&background=random`}
        alt={profile.name} 
        className="w-24 h-24 rounded-full object-cover border-4 border-white/50 shadow-lg relative z-10"
      />
    );
    
    const buttonStyle = theme.id === 'neon-grid' 
        ? { clipPath: 'polygon(15px 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%, 0 15px)' } 
        : {};

    const content = (
        <div
            className={`relative w-full h-full p-6 flex flex-col items-center overflow-y-auto ${themeClasses}`}
            style={bgStyle}
        >
            <ThemeEffects theme={theme} />

            <div className="relative z-10 flex flex-col items-center w-full pt-10">
                {theme.id === 'cyberpunk-glow' ? (
                    <div className="relative w-24 h-24 mb-4">
                        {profileImage}
                        <div className="absolute top-0 left-0 w-full h-full rounded-full border-2 border-pink-500 animate-glitchTop opacity-70"></div>
                        <div className="absolute top-0 left-0 w-full h-full rounded-full border-2 border-blue-500 animate-glitchBottom opacity-70"></div>
                    </div>
                ) : theme.id === 'volcanic-glow' ? (
                    <div className="relative mb-4 w-24 h-24">
                        <div className="absolute inset-0 rounded-full bg-orange-500/70 blur-2xl animate-pulse [animation-duration:4s]"></div>
                        {profileImage}
                    </div>
                ) : theme.id === 'neon-pulse' ? (
                    <div className="relative mb-4 w-24 h-24">
                         <div className="absolute inset-[-4px] rounded-full animate-neon-pulse z-0"></div>
                        {profileImage}
                    </div>
                ) : theme.id === 'cyber-wave' || theme.id === 'neon-grid' ? (
                    <div className="relative mb-4 w-24 h-24">
                        <div className={`absolute inset-[-4px] blur-xl opacity-75 animate-pulse [animation-duration:5s] rounded-2xl ${theme.id === 'cyber-wave' ? 'bg-gradient-to-br from-purple-500 to-blue-500' : 'bg-gradient-to-br from-fuchsia-500 to-purple-500'}`}></div>
                         <img 
                            src={profile.profilePicture || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name)}&background=random`} 
                            alt={profile.name} 
                            className="w-24 h-24 rounded-2xl object-cover border-2 border-white/30 shadow-lg relative z-10"
                        />
                    </div>
                ) : (
                    <div className="mb-4">{profileImage}</div>
                )}
                
                {theme.id === 'matrix-green' ? (
                    <>
                        <GlitchText as="h2" className="text-2xl font-bold">{profile.name}</GlitchText>
                        <GlitchText className="text-center text-sm opacity-90">{profile.username}</GlitchText>
                        <GlitchText className="text-center text-sm mt-2">{profile.bio}</GlitchText>
                    </>
                ) : (
                    <>
                        <h2 className="text-2xl font-bold">{profile.name}</h2>
                        <p className={`text-center text-sm opacity-90 ${theme.id === 'volcanic-glow' ? 'text-orange-400 font-semibold' : ''} ${theme.id === 'neon-pulse' ? 'text-pink-400' : ''}`}>{profile.username}</p>
                        <p className="text-center text-sm mt-2">{profile.bio}</p>
                    </>
                )}

                <div className="w-full space-y-4 mt-6">
                    {links.map(link => {
                        const hasValidUrl = link.url && link.url.trim() !== '' && link.url.trim() !== 'https://' && link.url.trim() !== 'http://';
                        
                        return (
                            <a 
                                key={link.id} 
                                href={hasValidUrl ? link.url : '#'}
                                onClick={(e) => { if (!hasValidUrl) e.preventDefault(); }}
                                target={hasValidUrl ? "_blank" : undefined}
                                rel={hasValidUrl ? "noopener noreferrer" : undefined}
                                style={buttonStyle}
                                className={`w-full block p-4 font-semibold text-center transition-all duration-200 shadow-md ${theme.buttonColor} ${theme.buttonTextColor} ${theme.id !== 'neon-grid' ? 'rounded-xl' : ''} ${hasValidUrl ? `hover:scale-105 hover:${theme.buttonHoverColor}` : 'cursor-default opacity-75'}`}
                            >
                                {link.title}
                            </a>
                        );
                    })}
                </div>

            </div>
        </div>
    );
    
    if (showFrame) {
        return (
            <div className={`w-full max-w-sm h-[700px] max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden border-8 border-gray-800 dark:border-gray-600`}>
                {content}
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen flex justify-center bg-gray-100 dark:bg-gray-900">
            <div className="w-full max-w-md h-full">
                {content}
            </div>
        </div>
    );
};