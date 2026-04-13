import React from 'react';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const AddCoffee = () => {
    const handleAddCoffee = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newCoffee = Object.fromEntries(formData.entries());
        console.log(newCoffee);

        //    send coffee data to server
        fetch('https://coffee-store-bd-server.onrender.com/coffees', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newCoffee)
        })
            .then(res => res.json())
            .then(data => {
                if (data.insertedId) {
                    Swal.fire({
                        title: "Coffee Added Successfully!",
                        icon: "success",
                        draggable: true
                    });
                }
                form.reset()
            })

    }
    return (
        <div className='p-16'>
            <Link to='/' className='text-xl font-bold text-gray-500 hover:text-blue-500'>Back to Home</Link>
            <div className='p-10 text-center space-y-6'>
                <h1 className='text-6xl font-bold'>Add Coffee</h1>
                <p className=''>It is a long established fact that a reader will be distraceted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here.</p>
                {/* form */}
                <form onSubmit={handleAddCoffee}>
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Coffee Name</label>
                            <input type="text" className="input w-full" name='name' placeholder="Coffee Name" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Quantity</label>
                            <input type="text" name='quantity' className="input w-full" placeholder="Quantity" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Supplier</label>
                            <input type="text" name='supplier' className="input w-full" placeholder="Supplier Name" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Taste</label>
                            <input type="text" name='taste' className="input w-full" placeholder="Coffee Taste" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                            <label className="label">Category</label>
                            <input type="text" name='category' className="input w-full" placeholder="Coffee Category" />
                        </fieldset>
                        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                            <label className="label">Price</label>
                            <input type="text" name='price' className="input w-full" placeholder="Price per cup" />
                        </fieldset>
                    </div>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4 mt-6">
                        <label className="label">Photo</label>
                        <input type="text" name='photo' className="input w-full" placeholder="Photo URL" />
                    </fieldset>

                    <input type="submit" value="Add Coffee" className='btn w-full mt-6' />
                </form>
            </div>
        </div>
    );
};

export default AddCoffee;