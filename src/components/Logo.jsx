import React from 'react';

const Logo = () => (
    <div className="flex items-center gap-2 font-bold text-xl">
        <div className="w-6 h-6 rounded-full flex items-center justify-center relative" style={{ backgroundColor: 'var(--accent-orange)' }}>
            <div className="w-2 h-2 bg-white rounded-sm transform rotate-45"></div>
        </div>
        Naseeb
    </div>
);

export default Logo;
