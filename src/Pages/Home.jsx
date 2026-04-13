import React, { useState } from 'react';
import AddCoffee from './AddCoffee';
import { Link, useLoaderData } from 'react-router';
import CoffeeCard from '../Component/CoffeeCard';

const Home = () => {
    const initialCoffees = useLoaderData();
    const [coffees, setCoffees] = useState(initialCoffees)
    return (
        <div className='max-w-7xl mx-auto p-12'>
            <h1 className='text-4xl font-bold text-[#001931] mb-6 text-center'>Our Popular Product</h1>
            <div className='w-10/12 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6'>
                {
                    coffees.map(coffee => <CoffeeCard 
                        key={coffee._id} 
                        coffees={coffees}
                        setCoffees={setCoffees}
                        coffee={coffee}></CoffeeCard>)
                }
            </div>
            <div className='w-2xl mx-auto mt-8'>
                <Link to='/addCoffee'>
                    <button className='btn w-full'>Add Coffee</button>
                </Link>
            </div>
        </div>
    );
};

export default Home;