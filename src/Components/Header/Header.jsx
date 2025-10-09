import React from 'react';
import { NavLink } from 'react-router';
import logoImg from '../../assets/logo.png'
import githubImg from '../../assets/github.png'
import { Link } from 'react-router';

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
                            <NavLink to='/'
                                className={({ isActive }) => isActive ? 'text-blue-500 font-bold border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}>
                                <li className=''>Home</li></NavLink>

                            <NavLink to='/apps'
                                className={({ isActive }) => isActive ? 'text-blue-500 font-bold border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}>
                                <li className='' >Apps</li></NavLink>
                            <NavLink to='/installed'
                             className={({ isActive }) => isActive ? 'text-blue-500 font-bold border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}> <li>Installation</li></NavLink>
                        </ul>
                    </div>
                   <Link>
                    <div className='flex items-center justify-center gap-1'>
                        
                        <img className='h-[30px] w-[30px]' src={logoImg} alt="" srcset="" />
                        <a className="text-xl font-bold bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">HERO.IO</a>
                    </div>
                    </Link>

                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal gap-4 px-1">
                        <NavLink to='/'
                            className={({ isActive }) => isActive ? 'text-blue-500 font-bold border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}>
                            <li className=''>Home</li></NavLink>

                        <NavLink to='/apps'
                            className={({ isActive }) => isActive ? 'text-blue-500 font-bold border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}>
                            <li className='' >Apps</li></NavLink>
                         <NavLink to='/installed'
                             className={({ isActive }) => isActive ? 'text-blue-500 font-bold border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}> <li>Installation</li></NavLink>
                    </ul>
                </div>
                <div className="navbar-end">
                    <a href='https://github.com/nAthHaiman/PH_Assignment_08_HeroApps'  target="_blank" className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white"><span><img src={githubImg} alt="" /></span>Contribute</a>
                </div>
            </div>
        </div>
    );
};

export default Header;