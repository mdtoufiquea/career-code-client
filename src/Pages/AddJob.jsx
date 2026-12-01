import React, { useContext } from 'react';
import { AuthContext } from '../Context/AuthContext';
import axios from 'axios';

const AddJob = () => {

    const {user} = useContext(AuthContext)
    const handleAdd = e => {
        e.preventDefault()
        const form = e.target;
        const formData = new FormData(form)
        const data = Object.fromEntries(formData.entries())
        // console.log(data);
        const {min,max,currency, ...newJob} = data;
        newJob.salaryRange = {min,max,currency}

        newJob.requirements = newJob.requirement.split(',').map(res => res.trim());

        newJob.responsibilities = newJob.responsibilities.split(',').map(res=> res.trim())
        newJob.status = 'active'
        console.log(newJob)

        axios.post('http://localhost:3000/jobs', newJob)
        .then(res => {
            console.log(res.data)
            if(res.data.insertedId){
                alert('Done')
            }
        }).catch(error => {
            console.log(error)
        })




    };

    if(!user){
       return <div>Loading....</div>
    }

    return (
        <div>
            <h1>Add job</h1>
            <form onSubmit={handleAdd}>
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                    <legend className="fieldset-legend">Basic job Info</legend>

                    <label className="label">Job Title</label>
                    <input type="text" className="input" name='title' placeholder="Job title" />

                    <label className="label">Company</label>
                    <input type="text" className="input" name='company' placeholder="Company Name" />

                    <label className="label">Location</label>
                    <input type="text" className="input"
                        name='location' placeholder="Company Location" />
                    <label className="label">Company Logo</label>
                    <input type="text" className="input"
                        name='logo' placeholder="Company Logo url" />
                </fieldset>
                {/* {job type} */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                    <legend className="fieldset-legend">Job type</legend>
                    <div className="filter">
                        <input className="btn filter-reset" type="radio" name="jobType" aria-label="All" />
                        <input className="btn" type="radio" value={'on-site'} name="jobType" aria-label="on-site" />
                        <input className="btn" type="radio" value={'remote'} name="jobType" aria-label="remote" />
                        <input className="btn" type="radio" value={'Hybrid'} name="jobType" aria-label="Hybrid" />
                    </div>
                </fieldset>
                {/* {job category} */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                    <legend className="fieldset-legend">Job Category</legend>
                    <select defaultValue="Pick a color" className="select">
                        <option disabled={true}>Select category</option>
                        <option >Engineering<input type="text" value={'Engineering'} name='category' /></option>
                        <option>Marketing <input type="text" value={'Marketing'} name='category' /></option>
                        <option>finance <input type="text" value={'Finance'} name='category' /></option>
                    </select>
                </fieldset>
                {/* {Application Deadline} */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                    <legend className="fieldset-legend">Application Deadline</legend>
                    <input type="date"
                    name='deadline' className='input' />
                </fieldset>
                {/* {Salary Range} */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                    <legend className="fieldset-legend">Salary Range</legend>
                    <label className="label">Minimum Salary</label>
                    <input type="text" className="input"
                        name='min' placeholder="Minimum Salary" />

                    <label className="label">Maximum Salary </label>
                    <input type="text" className="input"
                        name='max' placeholder="Maximum Salary" />

                    <label className="label">Currency </label>
                    <select defaultValue="Pick a color" className="select">
                        <option disabled={true}>Select a Currency</option>
                        <option>BDT <input type="text" name='currency' value={'BDT'} /></option>
                        <option>USD <input type="text" name='currency' value={'USD'} /></option>
                        <option>EU <input type="text" name='currency' value={'EU'} /></option>
                    </select>
                </fieldset>
                {/* {Job description} */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                    <legend className="fieldset-legend">Job Description</legend>
                    <textarea className="textarea h-24" name='description' placeholder="Description"></textarea>
                </fieldset>
                {/* {job Requirement} */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                    <legend className="fieldset-legend">Job Requirement</legend>

                    <textarea className="textarea h-24" name='requirement' placeholder="Requirement (separate by comma)"></textarea>

                </fieldset>
                {/* {job Responsibilities} */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                    <legend className="fieldset-legend">Job Responsibilities</legend>

                    <textarea className="textarea h-24" name='responsibilities' placeholder="Responsibilities (separate by comma)"></textarea>

                </fieldset>

                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                    <legend className="fieldset-legend">HR related Info</legend>

                    <label className="label">HR Name</label>
                    <input type="text"  className="input" name='hr_name' placeholder="HR
                    
                     Name" />

                    <label className="label">HR Email</label>
                    <input type="text"
                    defaultValue={user.email} className="input" name='hr_email' placeholder="HR Email" />

                   
                </fieldset>

                <input type="submit" className='btn' value="Add Job" />

            </form>
        </div>
    );
};

export default AddJob; <h1>hello i am job</h1>