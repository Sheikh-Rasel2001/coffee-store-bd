import React, { useContext } from 'react';
import { Link } from 'react-router';
import AuthContext from '../Authentication/AuthContext';

const SignIn = () => {
    const {signInUser} = useContext(AuthContext);

    const handleSignInUser = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        // sign in user 
        signInUser(email, password)
        .then(result => {
            console.log(result.user);
            const userInfo = {
                email,
                lastSignInTime : result.user?.metadata?.lastSignInTime
            }
            fetch('https://coffee-store-bd-server.onrender.com/users', {
                method: 'PATCH',
                headers: {
                    'content-type' : 'application/json'
                },
                body: JSON.stringify(userInfo)
            })
            .then(res => res.json())
            .then(data => {
                console.log('after patch data', data);
            })
        })
        .catch(error => {
            console.log(error);
        })
    }
    return (
        <div className='flex justify-center items-center'>
            <div className='w-2xl p-10 space-y-5'>
                <h1 className='text-3xl text-[#001931] font-bold'>Sign In </h1>
                <form onSubmit={handleSignInUser} className='space-y-5'>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        {/* email */}
                        <label className="label">Email</label>
                        <input type="email" name='email' className="input w-full" placeholder="Email" />
                        {/* password */}
                        <label className="label">Password</label>
                        <input type="password" name='password' className="input w-full" placeholder="Password" />
                    </fieldset>
                    <input type="submit" value="Sign In" className='btn w-full' />
                    <p className='text-center'>Don't have an account? <Link to={'/auth/signUp'} className='text-blue-500 font-semibold underline'>Sign Up</Link></p>
                </form>
            </div>
        </div>
    );
};

export default SignIn;