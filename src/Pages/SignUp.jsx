import React, { useContext } from 'react';
import AuthContext from '../Authentication/AuthContext';
import Swal from 'sweetalert2';
import { updateProfile } from 'firebase/auth';
import { Link } from 'react-router';

const SignUp = () => {
    const { createUser } = useContext(AuthContext);

    const handleSignupUser = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form)
        const { email, password, ...restFormData } = Object.fromEntries(formData.entries())

        // create user 
        createUser(email, password)
            .then(result => {
                // console.log(result.user);
                const user = result.user;

                const userProfile = {
                    email,
                    ...restFormData,
                    creationTime : user?.metadata?.creationTime,
                    lastSignInTime : user?.metadata.lastSignInTime
                }

                // update profile of user
                updateProfile(user, {
                    displayName: restFormData.name,
                    photoURL: restFormData.photo
                })
                    .then(() => {
                        fetch('https://coffee-store-bd-server.onrender.com/users', {
                            method: 'POST',
                            headers: {
                                'content-type': 'application/json'
                            },
                            body: JSON.stringify(userProfile)
                        })
                            .then(res => res.json())
                            .then(data => {
                                if (data.insertedId) {
                                    Swal.fire({
                                        position: "top-end",
                                        icon: "success",
                                        title: "Your work has been saved",
                                        showConfirmButton: false,
                                        timer: 1500
                                    });
                                }
                            })
                        form.reset();
                    })
                    .catch(error => {
                        console.log('Updated error', error);
                    }) // update user profile
            })
            .catch(error => {
                console.log(error);
            }) //create user end

    }
    return (
        <div className='flex justify-center items-center'>

            <div className='w-2xl p-10 space-y-5'>
                <h1 className='text-3xl text-[#001931] font-bold'>Create an Account</h1>
                <form onSubmit={handleSignupUser} className='space-y-5'>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        {/* name */}
                        <label className="label">Name</label>
                        <input type="text" name='name' className="input w-full" placeholder="Name" />
                        {/* address */}
                        <label className="label">Address</label>
                        <input type="text" name='address' className="input w-full" placeholder="Address" />
                        {/* phone number */}
                        <label className="label">Phone Number</label>
                        <input type='text' name='phone' className="input w-full" placeholder="Phone Number" />
                        {/* photo */}
                        <label className="label">Photo URL</label>
                        <input type='text' name='photo' className="input w-full" placeholder="Photo URL" />
                        {/* email */}
                        <label className="label">Email</label>
                        <input type="email" name='email' className="input w-full" placeholder="Email" />
                        {/* password */}
                        <label className="label">Password</label>
                        <input type="password" name='password' className="input w-full" placeholder="Password" />
                    </fieldset>
                    <input type="submit" value="Create an Account" className='btn w-full' />
                    <p className='text-center'>Already have an account? <Link to={'/auth/signIn'} className='text-blue-500 font-semibold underline'>Sign In </Link></p>
                </form>
            </div>
        </div>
    );
};

export default SignUp;