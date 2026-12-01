import React from 'react';
import { Link, useLoaderData } from 'react-router';

const JobDetails = () => {
    const job = useLoaderData();
    console.log(job)
    return (
        <div className='my-10'>
           <h1 className='text-2xl my-2'>Job title:{job.title}</h1>
           <h1 className='text-2xl my-2'>Company: {job.company}</h1>
           
           <Link to={`/jobApply/${job._id}`}>
            <button className="btn btn-primary">Apply Now</button>
           </Link>
        </div>
    );
};

export default JobDetails;