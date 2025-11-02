import React, { useMemo } from 'react';

export const SmileyEffect: React.FC<{ count?: number }> = ({ count = 20 }) => {
    const smileys = useMemo(() => {
        const smileyEmojis = ['😀', '😂', '😍', '🥳', '😎', '🤩', '😜', '😇'];
        return Array.from({ length: count }).map((_, i) => {
            const style: React.CSSProperties = {
                left: `${Math.random() * 90}vw`,
                animationDuration: `${Math.random() * 10 + 10}s`,
                animationDelay: `${Math.random() * 8}s`,
                fontSize: `${Math.random() * 2 + 1}rem`,
            };
            return (
                <div key={i} className="smiley-particle" style={style}>
                    {smileyEmojis[i % smileyEmojis.length]}
                </div>
            );
        });
    }, [count]);

    return <div className="absolute inset-0 w-full h-full overflow-hidden">{smileys}</div>;
};
