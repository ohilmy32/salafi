import React from 'react';

export const HeartIcon = ({ style = {} }) => (
    <svg className="icon-svg" style={{ stroke: 'currentColor', ...style }} viewBox="0 0 24 24">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
    </svg>
);

export const PlayIcon = () => (
    <svg className="icon-svg" viewBox="0 0 24 24" style={{ width: '14px', height: '14px' }}>
        <path d="M5 3l14 9-14 9V3z"></path>
    </svg>
);

export const ChatIcon = () => (
    <svg className="icon-svg" viewBox="0 0 24 24">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
    </svg>
);

export const LayersIcon = () => (
    <svg className="icon-svg" viewBox="0 0 24 24">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
    </svg>
);

export const LocationIcon = () => (
    <svg style={{ width: '20px', height: '20px', stroke: 'white', fill: 'none' }} viewBox="0 0 24 24">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
        <circle cx="12" cy="10" r="3"></circle>
    </svg>
);

export const ArrowUpIcon = () => (
    <svg className="icon-svg" style={{ stroke: 'white' }} viewBox="0 0 24 24">
        <path d="M18 15l-6-6-6 6"></path>
    </svg>
);
