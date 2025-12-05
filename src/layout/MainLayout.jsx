import React, { useEffect, useState } from 'react'
import { RiListSettingsLine } from "react-icons/ri";

import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { FaBurger } from "react-icons/fa6";
import { LuMessagesSquare } from "react-icons/lu";
import { RiBillLine } from "react-icons/ri";

import { FaArrowAltCircleLeft } from "react-icons/fa";
import { FaArrowAltCircleRight } from "react-icons/fa";
import { MdDashboard } from "react-icons/md";
import SideMenu from '../comp/SideMenu';

export default function MainLayout() {
    const nav = useNavigate()
    useEffect(() => {
        let Token = localStorage.getItem("Token") || sessionStorage.getItem("Token")
        if (!Token)
            nav("/Login")
    }, [])
    const [index, editindex] = useState(false)
    let close = () => {
        editindex(!index)
    }

    return (
        <div className='flex justify-center w-full bg-white text-black '>
            <div className='container bg-white flex flex-row w-full max-w-[1494px]'>
                <SideMenu index={index} />
                <div className='bg-yellow overflow-scroll grow min-h-dvh'>
                    <button className='ms-2 h-10 w-10 bg-white flex justify-center items-center btn-circle cursor-pointer' onClick={() => close()}>{index ? <FaArrowAltCircleLeft /> : <FaArrowAltCircleRight />}</button>
                    <Outlet />
                </div>
            </div>
        </div>
    )
}
