import { RiListSettingsLine } from "react-icons/ri";

import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import imge from '../assets/image.png'
import { FaBurger } from "react-icons/fa6";
import { LuMessagesSquare } from "react-icons/lu";
import { RiBillLine } from "react-icons/ri";


import { MdDashboard } from "react-icons/md";
import toast from 'react-hot-toast';
export default function SideMenu({ index }) {
    const nav=useNavigate()
    const logout = () => {
        localStorage.removeItem("Token")
        sessionStorage.removeItem("Token")
        nav("/Login")
        toast.success("Loggedout")
    }
    return (
        (index ?
            (
                <div className='w-[150px] md:w-[200px] lg:w-[350px] h-dvh flex flex-col gap-0 md:gap-2 p-1 md:p-4 '>
                    <img onClick={()=>{nav("/")}} className='mx-auto cursor-pointer active:w-[90%]' src={imge} alt="" />
                    <NavLink className={({ isActive }) => 'flex items-center gap-2.5 text-[14px] md:text-xl w-full font-medium rounded-[8px] p-4  hover:bg-yellow ' + (isActive ? 'bg-yellow ' : '')} to="/Dashboard"><MdDashboard /> Dashboard </NavLink>
                    <NavLink className={({ isActive }) => 'flex items-center gap-2.5  text-[14px] md:text-xl font-medium rounded-[8px] p-4  hover:bg-yellow ' + (isActive ? 'bg-yellow ' : '')} to="/Food_and_drinks"><FaBurger /> Food & drinks</NavLink>
                    <NavLink className={({ isActive }) => 'flex items-center gap-2.5 text-[14px] md:text-xl font-medium rounded-[8px] p-4  hover:bg-yellow ' + (isActive ? 'bg-yellow ' : '')} to="/Messages"><LuMessagesSquare /> Messages</NavLink>
                    <NavLink className={({ isActive }) => 'flex items-center gap-2.5 text-[14px] md:text-xl font-medium rounded-[8px] p-4  hover:bg-yellow ' + (isActive ? 'bg-yellow ' : '')} to="/Bills"><RiBillLine /> Bills</NavLink>
                    <NavLink className={({ isActive }) => 'flex items-center gap-2.5 text-[14px] md:text-xl font-medium rounded-[8px] p-4  hover:bg-yellow ' + (isActive ? 'bg-yellow ' : '')} to="/Settings"><RiListSettingsLine /> Settings</NavLink>
                    <button className='btn btn-error' onClick={logout} >Logout</button>
                </div>
            ) : null
        ))
}
