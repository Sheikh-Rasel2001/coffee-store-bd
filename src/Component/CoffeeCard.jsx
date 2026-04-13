import React from 'react';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const CoffeeCard = ({ coffee, coffees, setCoffees }) => {

    const { _id, name, photo, supplier, price } = coffee

    const handleDelete = (_id) => {
        // console.log(_id);
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            console.log(result.isConfirmed);
            if (result.isConfirmed)

                // start delete from server
                fetch(`https://coffee-store-bd-server.onrender.com/coffees/${_id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });
                            const remainingCoffees = coffees.filter(coff => coff._id !== _id);
                            setCoffees(remainingCoffees);
                        }
                    })
        });
    }

    return (
        <div className='flex justify-between items-center p-6 bg-gray-50 border shadow-2xl border-gray-300'>
            <div className=''>
                <img src={photo} alt={name} className='' />
            </div>
            <div className='w-full flex justify-around items-center'>
                <div>
                    <p>Name : <span>{name}</span></p>
                    <p>Supplier : <span>{supplier}</span></p>
                    <p>Price : <span>{price}</span></p>
                </div>
                <div className='flex flex-col gap-6'>
                    <Link to={`/coffee/${_id}`}>
                        <button className='btn'>Details</button>
                    </Link>
                    <Link to={`/updatedCoffee/${_id}`}>
                        <button className='btn'>Edit</button>
                    </Link>
                    <button onClick={() => handleDelete(_id)} className='btn'>Delete</button>
                </div>
            </div>
        </div>
    );
};

export default CoffeeCard;