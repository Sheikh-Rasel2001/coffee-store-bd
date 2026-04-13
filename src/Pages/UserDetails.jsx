import React from 'react';
import { useLoaderData } from 'react-router';

const UserDetails = () => {
    const userDetails = useLoaderData();
   const {name, address, phone, photo, email} = userDetails;
    return (
        <div className='w-2xl mx-auto flex items-center justify-center gap-8 border p-10 border-gray-300 shadow-2xl'>
           <div>
                <img src={photo} alt={name} />
           </div>
           <div className='space-y-4'>
            <p className=''>Name : <span>{name}</span></p>
            <p>Address : {address}</p>
            <p>Phone Number : {phone}</p>
            <p>Email : {email}</p>
           </div>
        </div>
    );
};

export default UserDetails;