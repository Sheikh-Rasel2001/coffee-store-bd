import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Component/Navbar';

const MainLayout = () => {
    return (
        <div>
            <header className='max-w-7xl mx-auto'>
                <Navbar></Navbar>
            </header>
            <main className='max-w-7xl mx-auto'>
                <Outlet></Outlet>
            </main>
        </div>
    );
};

export default MainLayout;