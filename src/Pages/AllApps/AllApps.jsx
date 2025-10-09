import React, { useState } from 'react';
// import { useLoaderData } from 'react-router';
import Apps from '../Apps/Apps';
import useApplications from '../../Hook/Hook';

const AllApps = () => {

    const {applications , loading} = useApplications();
    const allAppsData = applications;

    const [search , setSearch ] = useState('')
    
    const input = search.trim(' ').toLowerCase();
    const product = input? allAppsData.filter(single => single.title.toLowerCase().includes(input)) : allAppsData ;


    const handleSearch = e=>{
            setSearch(e.target.value);
    }
    
   if (loading) return  <p className='flex justify-center mt-[4em]'><span className=" loading loading-infinity loading-xl"></span></p>
        
    return (
        <div>
            <h3 className='text-3xl font-bold text-center mt-3'>Our All Applications</h3>
            <p className=' md:text-sm opacity-80 text-center mt-3'>Explore All Apps on the Market developed by us. We code for Millions</p>
            <div className='flex justify-between items-center px-10 gap-20 mt-4 mb-4'>
                <h3 className='font-bold'> ({product.length}) Apps Found</h3>
                <label onChange={handleSearch} className="input">
                    <svg className="h-[0.75em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeWidth="2.5"
                            fill="none"
                            stroke="currentColor"
                        >
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                        </g>
                    </svg>
                    <input type="search" required placeholder="Search" />
                </label>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-4 justify-items-center mx-auto gap-2 md:mt-6 gap-y-3'>
                {
                    product.map(app => <Apps app={app}></Apps>)
                }
            </div>
        </div>
    );
};

export default AllApps;