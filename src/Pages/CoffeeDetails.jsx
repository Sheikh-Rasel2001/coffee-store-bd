import React from 'react';
import { Link, useLoaderData } from 'react-router';

const CoffeeDetails = () => {
    const coffeeDetails = useLoaderData();
    const { name, photo, supplier, category, taste } = coffeeDetails;
    // console.log(coffeeDetails);
    return (
        <div className='p-20'>
            <Link to='/' className='mb-6 text-gray-500 hover:text-blue-500'>Back to Home</Link>
            <div className='flex justify-center items-center gap-8 px-12 py-6 bg-gray-200 w-2xl mx-auto'>
                <div>
                    <img src={photo} alt={name} />
                </div>
                <div>
                    <h1 className='text-2xl text-[#001931] font-bold'> {name}</h1>
                    <p>Supplier : {supplier}</p>
                    <p>Category : {category}</p>
                    <p>Taste : {taste}</p>
                </div>
            </div>
        </div>
    );
};

export default CoffeeDetails;