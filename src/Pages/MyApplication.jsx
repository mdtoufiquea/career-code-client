import React, { Suspense, useContext } from 'react';
import ApplicationStats from './ApplicationStats';
import ApplicationList from './ApplicationList';
import { AuthContext } from '../Context/AuthContext';
import { myApplicationPromise } from '../api/applicationApi';

const MyApplication = () => {
    const {user} = useContext(AuthContext)
    return (
        <div>
            <ApplicationStats></ApplicationStats>
            <Suspense fallback={'loading you application'}>
                <ApplicationList myApplicationPromise={myApplicationPromise(user.email)}></ApplicationList>
            </Suspense>
        </div>
    );
};

export default MyApplication;