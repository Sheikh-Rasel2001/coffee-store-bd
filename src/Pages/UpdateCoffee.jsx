import React from 'react';
import { Link, useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const UpdateCoffee = () => {
    const { _id, name, price, supplier, photo, category, taste, quantity } = useLoaderData();
    const handleUpdatedCoffee = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updatedCoffee = Object.fromEntries(formData.entries());

        // send for update coffee
        fetch(`https://coffee-store-bd-server.onrender.com/coffees/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updatedCoffee)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);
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
        <div className='p-16'>
            <Link to='/' className='text-xl font-bold text-gray-500 hover:text-blue-500'>Back to Home</Link>
            <div className='p-10 text-center space-y-6'>
                <h1 className='text-6xl font-bold'>Update Coffee</h1>
                {/* form */}
                <form onSubmit={handleUpdatedCoffee}>
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Coffee Name</label>
                            <input type="text" defaultValue={name} className="input w-full" name='name' placeholder="Coffee Name" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Quantity</label>
                            <input type="text" name='quantity' defaultValue={quantity} className="input w-full" placeholder="Quantity" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Supplier</label>
                            <input type="text" name='supplier' defaultValue={supplier} className="input w-full" placeholder="Supplier Name" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Taste</label>
                            <input type="text" name='taste' defaultValue={taste} className="input w-full" placeholder="Coffee Taste" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                            <label className="label">Category</label>
                            <input type="text" name='category' defaultValue={category} className="input w-full" placeholder="Coffee Category" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Price</label>
                            <input type="text" name='price' defaultValue={price} className="input w-full" placeholder="Price per cup" />
                        </fieldset>
                    </div>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4 mt-6">
                        <label className="label">Photo</label>
                        <input type="text" name='photo' defaultValue={photo} className="input w-full" placeholder="Photo URL" />
                    </fieldset>

                    <input type="submit" value="Update Coffee" className='btn w-full mt-6' />
                </form>
            </div>
        </div>
    );
};

export default UpdateCoffee;