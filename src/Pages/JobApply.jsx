import React, { useContext } from 'react';
import { Link, useParams } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import axios from 'axios';
import Swal from 'sweetalert2';

const JobApply = () => {
    const { user } = useContext(AuthContext)
    const { id: jobId } = useParams()

    const handleSubmit = e => {
        e.preventDefault();

        const form = e.target;
        const linkedin = form.linkedin.value;
        const github = form.github.value;
        const resume = form.resume.value;


        const application = {
            jobId,
            applicant: user.email,
            linkedin,
            github,
            resume
        }

        axios.post('http://localhost:3000/application', application)
            .then(res => {
                console.log(res.data)
                if (res.data.insertedId) {
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Your work has been saved",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            }).catch(error => {
                console.log(error)
            })
    }

    return (
        <div>
            <h1 className='text-4xl'>Apply for job : <Link to={`/jobs/${jobId}`}>Details</Link> </h1>

            <form onSubmit={handleSubmit}>
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">

                    <label className="label">LinkedIn</label>
                    <input type="url" className="input" name='linkedin' placeholder="LinkedIn link" />

                    <label className="label">Github</label>
                    <input type="url" className="input"
                        name='github' placeholder="GitHub Link" />

                    <label className="label">Resume</label>
                    <input type="url" className="input" name='resume' placeholder="Resume link" />

                    <input type="submit" className='btn' value="Apply" />
                </fieldset>
            </form>

        </div>
    );
};

export default JobApply;