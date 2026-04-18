import React from 'react';
import logo from '../assets/images/logo.png'
import { NavLink } from 'react-router';

const nav = () => {
    return (
        <div className='shadow'>
            <div className='flex gap-3 justify-between items-center container mx-auto'>
                <img className='max-w-12' src={logo} alt="icon" />
                <ul className='flex gap-4'>
                    <li><NavLink to={"/"} className={({ isActive }) => isActive ? 'border-b-2 pb-1 border-purple-500 text-purple-500' : ''}>
                        Home
                    </NavLink></li>
                <li><NavLink to={"apps"} className={({ isActive }) => isActive ? 'border-b-2 pb-1 border-purple-500 text-purple-500' : ''}>
                    Apps
                </NavLink></li>
                <li>
                    <NavLink to={"installation"} className={({ isActive }) => isActive ? 'border-b-2 pb-1 border-purple-500 text-purple-500' : ''}>
                        Installation
                    </NavLink>
                </li>
                </ul>
                <button className='btn bg-purple-500 text-white'>Contribute</button>
            </div>
        </div>
    );
};

export default nav;