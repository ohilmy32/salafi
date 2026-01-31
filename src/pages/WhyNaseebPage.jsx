import React, { useEffect } from 'react';

const WhyNaseebPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div style={{ paddingTop: '120px', paddingBottom: '80px', minHeight: '80vh' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 40px' }}>
                <h1 style={{
                    fontSize: '3rem',
                    fontWeight: 400,
                    color: 'var(--color-surface-dark)',
                    marginBottom: '40px',
                    fontFamily: 'var(--font-pencerio)',
                    lineHeight: 1.1
                }}>Why Naseeb?</h1>

                <div style={{
                    fontSize: '1.2rem',
                    color: 'var(--color-text-muted)',
                    lineHeight: 1.8,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '24px'
                }}>
                    <p>
                        Naseeb exists because most dating apps are not trying to help you find your person. They are trying to keep you swiping until your thumb develops muscle memory.
                    </p>

                    <p>
                        The longer you stay, the more they win.
                    </p>
                    <p>
                        Most matches lead to absolutely nothing. People swipe out of boredom, curiosity, or because they are killing time.
                    </p>

                    <p>
                        Conversations fade. Intentions stay unclear. Time gets wasted.
                    </p>

                    <p>
                        And meanwhile… you are tired of broadcasting to the entire world that you are single.
                    </p>

                    <p>
                        Tired of aunties and amos asking “3obalek?” at every wedding, eid, and random family gathering.
                    </p>

                    <p>
                        You want privacy. Dignity. A little peace.
                    </p>
                    <p>
                        You already know what you are looking for.
                    </p>

                    <p>
                        Traditional matchmakers can feel awkward, expensive, and stuck in the past.
                    </p>

                    <p>
                        Naseeb brings modern technology to something timeless: helping you meet your life partner with intention, respect, and discretion.
                    </p>

                    <p>
                        No doom swiping.
                    </p>
                    <p>
                        No public profiles screaming “available.”
                    </p>

                    <p>
                        Naseeb sends you thoughtful matches that actually meet your preferences, and explains why you were introduced.
                    </p>

                    <p>
                        If both sides agree, Naseeb connects you directly through a private video chat or phone call.
                    </p>

                    <p>
                        No endless messaging. No games. Just real conversation, when it feels right.
                    </p>

                    <p>
                        Yes, there are a lot of Muslim apps.
                    </p>
                    <p>
                        Hopefully, this will be the last.
                    </p>

                    <p>
                        Naseeb does not win by keeping you on the app. Naseeb wins when you do.
                    </p>

                    <p>Built by Muslims. For people who are serious.</p>
                </div>
            </div>
        </div>
    );
};

export default WhyNaseebPage;
