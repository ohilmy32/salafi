import React from 'react';

const TypingIndicator = () => (
    <div className="flex gap-1 p-4 opacity-60">
        <div
            className="w-1.5 h-1.5 bg-white rounded-full"
            style={{
                animation: 'bounce 1.4s infinite ease-in-out both',
                animationDelay: '-0.32s'
            }}
        ></div>
        <div
            className="w-1.5 h-1.5 bg-white rounded-full"
            style={{
                animation: 'bounce 1.4s infinite ease-in-out both',
                animationDelay: '-0.16s'
            }}
        ></div>
        <div
            className="w-1.5 h-1.5 bg-white rounded-full"
            style={{
                animation: 'bounce 1.4s infinite ease-in-out both'
            }}
        ></div>
    </div>
);

const AISection = () => {
    return (
        <section className="rounded-[32px] p-12 flex flex-col relative overflow-hidden" style={{ backgroundColor: 'var(--card-dark)', color: 'var(--text-light)', boxShadow: '0 20px 40px rgba(0,0,0,0.25)' }}>
            <div className="flex justify-between items-start mb-8">
                <div>
                    <h3 className="text-2xl mb-2">Your Personal Matchmaker</h3>
                    <p className="opacity-60 text-sm">Powered by sincerity, not algorithms.</p>
                </div>
                <span className="px-4 py-2 rounded-[50px] text-xs uppercase tracking-wider" style={{ background: 'rgba(255,255,255,0.1)' }}>AI Beta</span>
            </div>

            <div className="flex flex-col gap-6 mt-auto">
                <div
                    className="message ai p-6 rounded-[20px] rounded-bl-[4px] text-base leading-relaxed border border-white/5"
                    style={{ background: 'rgba(255,255,255,0.05)', borderLeft: '2px solid var(--accent-orange)' }}
                >
                    Assalamu alaykum. I'm here to help you find a partner who shares your values. Instead of a bio, let's talk. How does your faith influence your daily decisions?
                </div>
                <div
                    className="message user p-6 rounded-[20px] rounded-br-[4px] self-end max-w-[80%] text-base leading-relaxed text-white"
                    style={{ background: 'var(--accent-orange)' }}
                >
                    It's central to everything. I'm looking for someone who balances deen with their career ambitions.
                </div>
                <TypingIndicator />
            </div>

            <div className="mt-auto pt-8 flex justify-between text-sm opacity-60" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <div>
                    <b className="block text-white text-xl mb-1">0</b>
                    Swipes
                </div>
                <div>
                    <b className="block text-white text-xl mb-1">100%</b>
                    Intentionality
                </div>
                <div>
                    <b className="block text-white text-xl mb-1">Halal</b>
                    Verified
                </div>
            </div>
        </section>
    );
};

export default AISection;
