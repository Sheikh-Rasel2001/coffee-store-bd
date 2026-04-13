import React from 'react';
import { NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div className='max-w-7xl mx-auto py-10'>
            <div className='flex justify-center items-center gap-6 text-xl'>
                <NavLink to={'/'}>Home</NavLink>
                <NavLink to={'/users'}>Users</NavLink>
                <NavLink to={'/addCoffee'}>Add Coffee</NavLink>
                <NavLink to={'/auth/signUp'}>Sign Up</NavLink>
            </div>
        </div>
    );
};

export default Navbar;