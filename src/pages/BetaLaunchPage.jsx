import React, { useEffect } from 'react';
import BetaLaunchSection from '../components/BetaLaunchSection';

const BetaLaunchPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div style={{ paddingTop: '0px' }}>
            <BetaLaunchSection />
        </div>
    );
};

export default BetaLaunchPage;
