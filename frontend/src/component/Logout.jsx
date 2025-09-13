import React from 'react'
import { useAuth } from '../context/authProvider'
import toast from 'react-hot-toast';

function Logout() {
    const [authUser, setAuthUser] = useAuth();
    const handleLogout = () => {
        try {
            setAuthUser({
                ...authUser,
                user: null
            })
            localStorage.removeItem("Users");
            toast.success("Logout successfully");
            window.location.reload();
        } catch (error) {
            toast.error("Error: "+ error.response.data.message);
        }
    };
  return (
    <div>
        <button className='px-3 py-2 text-white rounded-md cursor-pointer bg-red-500' onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Logout