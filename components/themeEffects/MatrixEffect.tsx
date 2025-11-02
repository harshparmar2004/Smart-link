import React, { useMemo } from 'react';

const CHARS = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export const MatrixEffect: React.FC<{ columnCount?: number; color?: string }> = ({ columnCount = 30, color = '#0f0' }) => {
    const columns = useMemo(() => {
        return Array.from({ length: columnCount }).map((_, i) => {
            const style: React.CSSProperties = {
                left: `${Math.random() * 100}vw`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${Math.random() * 5 + 5}s`,
                color: color,
                textShadow: `0 0 5px ${color}, 0 0 10px ${color}`,
            };
            const content = Array.from({ length: 50 }).map(() => CHARS.charAt(Math.floor(Math.random() * CHARS.length))).join('');
            return (
                <div key={i} className="matrix-column" style={style}>
                    {content}
                </div>
            );
        });
    }, [columnCount, color]);

    return <div className="absolute inset-0 w-full h-full overflow-hidden bg-black">{columns}</div>;
};
