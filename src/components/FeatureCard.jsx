import React from 'react';

const FeatureCard = ({ icon, title, description }) => {
    return (
        <div style={{
            padding: '32px',
            backgroundColor: 'var(--color-bg)',
            borderRadius: '24px',
            transition: 'transform 0.3s ease'
        }}>
            <div style={{
                fontSize: '2.5rem',
                marginBottom: '24px',
                lineHeight: 1
            }}>
                {icon}
            </div>
            <h3 style={{
                fontSize: '1.25rem',
                marginBottom: '12px',
                color: 'var(--color-surface-dark)',
                fontWeight: 700
            }}>{title}</h3>
            <p style={{
                fontSize: '0.95rem',
                color: 'var(--color-text-muted)',
                lineHeight: 1.6
            }}>{description}</p>
        </div>
    );
};

export default FeatureCard;
