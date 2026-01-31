import React, { useState } from 'react';

const SuggestionCard = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const suggestions = [
        { name: 'Layla', meta: 'Values: Deep Deen', avatarClass: 'av-3' },
        { name: 'Hassan', meta: 'Values: Family First', avatarClass: 'av-4' }
    ];

    const avatarStyles = {
        'av-1': { background: 'linear-gradient(135deg, #FF9F0A, #FF375F)' },
        'av-2': { background: 'linear-gradient(135deg, #30B0C7, #007AFF)' },
        'av-3': { background: 'linear-gradient(135deg, #AF52DE, #5856D6)' },
        'av-4': { background: 'linear-gradient(135deg, #32D74B, #00C7BE)' }
    };

    return (
        <div className="suggestion-card" style={{
            position: 'absolute',
            top: '100%',
            // left: '320px', // Removed fixed left to be relative to parent or handled by parent
            marginTop: '30px',
            width: '320px',
            background: 'var(--glass-bg)',
            backdropFilter: 'blur(25px)',
            WebkitBackdropFilter: 'blur(25px)',
            border: '1px solid var(--glass-border)',
            borderRadius: '24px',
            padding: '12px',
            boxShadow: 'var(--shadow-soft)',
            opacity: 0,
            animation: 'popUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 2s forwards',
            overflow: 'hidden',
            left: '50%', // Centered relative to parent if needed, or controlled by parent
            transform: 'translateX(-50%) translateY(20px) scale(0.95)', // Adjusted for centering
        }}>
            <ul className="suggestion-list" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {suggestions.map((item, index) => (
                    <li
                        key={index}
                        className="suggestion-item"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '10px 12px',
                            borderRadius: '16px',
                            cursor: 'pointer',
                            transition: 'background 0.2s',
                            marginBottom: '2px',
                            background: activeIndex === index ? 'rgba(255, 255, 255, 0.4)' : 'transparent'
                        }}
                        onClick={() => setActiveIndex(index)}
                        onMouseEnter={(e) => {
                            if (activeIndex !== index) {
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.5)';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (activeIndex !== index) {
                                e.currentTarget.style.background = 'transparent';
                            }
                        }}
                    >
                        <div className="avatar" style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            marginRight: '12px',
                            boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                            ...avatarStyles[item.avatarClass]
                        }}></div>
                        <div className="text-content" style={{
                            display: 'flex',
                            flexDirection: 'column'
                        }}>
                            <span className="name" style={{
                                fontSize: '0.95rem',
                                fontWeight: 500,
                                color: 'var(--text-primary)'
                            }}>{item.name}</span>
                            <span className="meta" style={{
                                fontSize: '0.8rem',
                                color: 'var(--text-secondary)'
                            }}>{item.meta}</span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default SuggestionCard;
