import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../Context/AuthContext';

const ApplicationList = () => {
    const { user } = useContext(AuthContext)
    const [application, setApplication] = useState([])

    useEffect(() => {
        fetch(`http://localhost:3000/applications?email=${user.email}`).then(res => res.json())
            .then(data => setApplication(data))
    }, [])

    

    return (
        <div>
            <h1>apply{application.length}</h1>
        </div>
    );
};

export default ApplicationList;