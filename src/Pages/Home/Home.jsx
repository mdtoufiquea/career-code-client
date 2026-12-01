import React, { Suspense } from 'react';
import Benner from './Benner';
import HotJobs from './HotJobs';

const Home = () => {

    
    return (
        <div>
            <Benner></Benner>

            <Suspense fallback={'loading hot jobs'}>
                <HotJobs></HotJobs>
            </Suspense>
        </div>
    );
};

export default Home;