import React, { useContext } from 'react';
import { AuthContext } from '../../Context/AuthContext';
import signinLottie from '../../assets/lotties/login.json.json'
import Lottie from 'lottie-react';
import { useLocation, useNavigate } from 'react-router';

const Signin = () => {

     const {signinUser} = useContext(AuthContext);


     const location = useLocation()
     const navigate = useNavigate();
     const from = location.state || '/'

        const handleSignin = e => {
            e.preventDefault();
            const form = e.target;
            const email = form.email.value;
            const password = form.password.value;
            console.log(email,password)
    
    
            signinUser(email,password)
            .then(result => {
                console.log(result)
                navigate(from)
            }).catch(error => {
                console.log(error)
            })
    
        }
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="text-center lg:text-left">
                    <Lottie style={{ width: '200px' }} animationData={signinLottie} loop={true}></Lottie>

                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <h1 className="text-5xl font-bold">Signin now!</h1>

                        <form onSubmit={handleSignin}>
                            <fieldset className="fieldset">
                                <label className="label">Email</label>
                                <input type="email" className="input" placeholder="Email"
                                    name='email' />
                                <label className="label">Password</label>
                                <input type="password" className="input" placeholder="Password" name='password' />
                                <div><a className="link link-hover">Forgot password?</a></div>
                                <button className="btn btn-neutral mt-4">Signin</button>
                            </fieldset>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signin;