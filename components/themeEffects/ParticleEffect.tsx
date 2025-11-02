import React, { useMemo } from 'react';

export const ParticleEffect: React.FC<{ count?: number, color?: string }> = ({ count = 100, color = 'white' }) => {
    const particles = useMemo(() => {
        return Array.from({ length: count }).map((_, i) => {
            const style: React.CSSProperties = {
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 2 + 1}px`,
                height: `${Math.random() * 2 + 1}px`,
                animationDelay: `${Math.random() * 20}s`,
                backgroundColor: color,
            };
            return <div key={i} className="particle" style={style} />;
        });
    }, [count, color]);

    return <div className="absolute inset-0 w-full h-full overflow-hidden">{particles}</div>;
};
