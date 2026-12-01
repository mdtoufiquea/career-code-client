import React, { useEffect, useState } from 'react';
import {} from 'react-router';
import JobsCard from '../Shared/JobsCard';

const HotJobs = () => {
    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3000/jobs')
        .then(res => res.json())
        .then(data => setJobs(data))
    }, [])

    console.log(jobs)
    return (
        <div>
            <h1 className='text-4xl text-center'>Hot job of the day</h1>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                {
                    jobs.map(job => <JobsCard key={job._id} job={job}></JobsCard>)
                }
            </div>
        </div>
    );
};

export default HotJobs;