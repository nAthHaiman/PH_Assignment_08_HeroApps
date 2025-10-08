import React from 'react';
import { NavLink } from 'react-router';
import logoImg from '../../assets/logo.png'

const Header = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabindex="0" role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabindex="0"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <NavLink> <li>Home</li></NavLink>
                            <NavLink> <li>Apps</li></NavLink>
                            <NavLink> <li>Installation</li></NavLink>
                        </ul>
                    </div>
                    <div className='flex items-center justify-center gap-1'>
                        <img className='h-[35px] w-[35px]' src={logoImg} alt="" srcset="" />
                        <a className="text-2xl font-bold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">HERO.IO</a>
                    </div>
                   
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        <NavLink> <li>Home</li></NavLink>
                        <NavLink> <li>Apps</li></NavLink>
                        <NavLink> <li>Installation</li></NavLink>
                    </ul>
                </div>
                <div className="navbar-end">
                    <a href='' className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white">Contribute</a>
                </div>
            </div>
        </div>
    );
};

export default Header;