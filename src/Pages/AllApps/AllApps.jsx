import React, { useState } from 'react';
// import { useLoaderData } from 'react-router';
import Apps from '../Apps/Apps';
import useApplications from '../../Hook/Hook';
import notFoundImg from '../../assets/App-Error.png'
import { Link } from 'react-router';

const AllApps = () => {

    const { applications, loading } = useApplications();
    const allAppsData = applications;

    const [search, setSearch] = useState('')
    const [searching, setSearching] = useState(false);

    const input = search.trim().toLowerCase();
    const product = input ? allAppsData.filter(single => single.title.toLowerCase().includes(input)) : allAppsData;



    const handleSearch = e => {
        setSearching(true);
        setSearch(e.target.value);

        setTimeout(() => {
            setSearching(false);
        }, 500)
    }

    if (loading) return <p className='flex justify-center mt-[4em]'><span className=" loading loading-infinity loading-xl"></span></p>
    return (
        <div>
            <h3 className='text-3xl font-bold text-center mt-3'>Our All Applications</h3>
            <p className=' md:text-sm opacity-80 text-center mt-3'>Explore All Apps on the Market developed by us. We code for Millions</p>
            <div className='flex justify-between items-center px-10 gap-20 mt-4 mb-4'>
                <h3 className='font-bold'> ({product.length}) Apps Found</h3>
                <label className="input">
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
                    <input onChange={handleSearch} type="search" required placeholder="Search" />
                </label>
            </div>
                <div className="relative min-h-[300px]">
                    {searching && (
                        <div className="absolute inset-0 flex justify-center items-center bg-white/50 z-10">
                            <span className="loading loading-infinity loading-xl"></span>
                        </div>
                    )}
               

                {product.length > 0
                    ? <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-items-center mx-auto gap-2 md:mt-6 gap-y-3'>
                        {
                            product.map(app => <Apps key={app.id} app={app} />)
                        }
                    </div>
                    : (
                        <div className='text-center mx-auto text-2xl'>
                            <img className='mx-auto max-w-[300px]' src={notFoundImg} alt="" />
                            <h3 className='text-3xl font-semibold mt-5 mb-3'>OPPS!! APP NOT FOUND</h3>
                            <p className='text-sm opacity-70 mb-2.5'>The App you are requesting is not found on our system.  please try another apps</p>
                            <Link to='/'>
                                <button className='btn mt-1.5 p-3 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white'>Go Back</button>
                            </Link>
                        </div>)
                }
            </div>
        </div>
    );
};

export default AllApps;