import React from 'react';
import { FaMapMarkerAlt } from "react-icons/fa";
import { Link } from 'react-router';

const JobsCard = ({ job }) => {
    const { title, location, company, company_logo, requirements, description, salaryRange, _id } = job
    return (
        <div>
            <div className="card bg-base-100 w-full shadow-sm">
                <div className='flex gap-5'>
                    <figure>
                        <img
                            src={company_logo}
                            className='w-16'
                            alt="Shoes" />
                    </figure>
                    <div>
                        <h1 className='text-2xl'>{company}</h1>
                        <p className='text-gray-500 flex items-center'><FaMapMarkerAlt /> {location}</p>
                    </div>
                </div>
                <div className="card-body">
                    <h2 className="card-title">
                        {title}
                        <div className="badge badge-secondary">NEW</div>
                    </h2>
                    <p>{description}</p>
                    <p>salary : {salaryRange.min} - {salaryRange.max} {salaryRange.currency}</p>
                    <div className="card-actions justify-st">

                        {
                            requirements.map((skills, index) => <div key={index} className="badge badge-outline">{skills}</div>)
                        }


                    </div>
                    <div className="card-actions justify-end">
                        <Link to={`/jobs/${_id}`}><button className="btn btn-primary">Show Details</button></Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobsCard;