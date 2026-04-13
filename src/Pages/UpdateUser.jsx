import React from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const UpdateUser = () => {

    const updateUser = useLoaderData();
    const { _id, name, address, phone, photo } = updateUser

    const handleUpdateUser = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updatedUser = Object.fromEntries(formData.entries())

        // update user profile and send server site 
        fetch(`https://coffee-store-bd-server.onrender.com/users/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updatedUser)
        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount) {
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Your work has been saved",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            })

    }

    return (
        <div className='flex justify-center items-center'>

            <div className='w-2xl p-10 space-y-5'>
                <h1 className='text-3xl text-[#001931] font-bold'>Create an Account</h1>
                <form onSubmit={handleUpdateUser} className='space-y-5'>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        {/* name */}
                        <label className="label">Name</label>
                        <input type="text" name='name' defaultValue={name} className="input w-full" placeholder="Name" />
                        {/* address */}
                        <label className="label">Address</label>
                        <input type="text" name='address' defaultValue={address} className="input w-full" placeholder="Address" />
                        {/* phone number */}
                        <label className="label">Phone Number</label>
                        <input type='text' name='phone' defaultValue={phone} className="input w-full" placeholder="Phone Number" />
                        {/* photo */}
                        <label className="label">Photo URL</label>
                        <input type='text' name='photo' defaultValue={photo} className="input w-full" placeholder="Photo URL" />
                    </fieldset>
                    <input type="submit" value="Update User Details" className='btn w-full' />
                </form>
            </div>
        </div>
    );
};

export default UpdateUser;