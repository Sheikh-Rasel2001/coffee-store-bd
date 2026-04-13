import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../Pages/Home";
import AddCoffee from "../Pages/AddCoffee";
import CoffeeDetails from "../Pages/CoffeeDetails";
import UpdateCoffee from "../Pages/UpdateCoffee";
import AuthLayout from "../Authentication/AuthLayout";
import SignUp from "../Pages/SignUp";
import Users from "../Pages/Users";
import SignIn from "../Pages/SignIn";
import UserDetails from "../Pages/UserDetails";
import UpdateUser from "../Pages/UpdateUser";

const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout></MainLayout>,
        children: [
            {
                index: true, 
                loader: () => fetch('https://coffee-store-bd-server.onrender.com/coffees'),
                element: <Home></Home>
            },
            {
                path: '/addCoffee',
                element: <AddCoffee></AddCoffee>
            },
            {
                path: '/coffee/:id',
                loader: ({params}) => fetch(`https://coffee-store-bd-server.onrender.com/coffees/${params.id}`),
                element: <CoffeeDetails></CoffeeDetails>
            },
            {
                path: '/updatedCoffee/:id',
                loader: ({params}) => fetch(`http://localhost:3000/coffees/${params.id}`),
                element: <UpdateCoffee></UpdateCoffee>
            },
            {
                path: '/users',
                loader: () => fetch('https://coffee-store-bd-server.onrender.com/users'),
                element: <Users></Users>
            },
            {
                path: '/userDetails/:id',
                loader: ({params}) => fetch(`https://coffee-store-bd-server.onrender.com/users/${params.id}`),
                element: <UserDetails></UserDetails>
            },
            {
                path: '/updateUser/:id',
                loader: ({params}) => fetch(`https://coffee-store-bd-server.onrender.com/users/${params.id}`),
                element: <UpdateUser></UpdateUser>
            }
        ]
    }, // main layout end
    {
        path: '/auth',
        element: <AuthLayout></AuthLayout>,
        children: [
            {
                path: '/auth/signUp',
                element: <SignUp></SignUp>
            },
            {
                path: '/auth/signIn',
                element: <SignIn></SignIn>
            }
        ]
    }

    
]);

export default router;