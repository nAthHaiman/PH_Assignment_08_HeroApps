import React, { useState } from 'react';
import { getStoredApps, removeFromStore } from '../../Utilities/Utilities';
import Installed from './Installed';
import { useLoaderData } from 'react-router';
import useApplications from '../../Hook/Hook';
import { toast } from 'react-toastify';

const InstallList = () => {


    const allData = useLoaderData();
    console.log(allData);

    const { loading } = useApplications();
    const [installed, setInstalled] = useState([]);

    const handleSort = (type) => {
        if (type === 'HL') {
            const sortHighToLow = [...installed].sort((a, b) => b.downloads - a.downloads)
            setInstalled(sortHighToLow)
        }
        if (type === 'LH') {
            const sortLowToHigh = [...installed].sort((a, b) => a.downloads - b.downloads)
            setInstalled(sortLowToHigh)
        }
    }


    useState(() => {
        const storeData = getStoredApps();
        const convertData = storeData.map(singleId => parseInt(singleId));
        const myData = allData.filter(single => convertData.includes(single.id));
        console.log(myData);
        setInstalled(myData);
    }, [])

    const handleRemove = (id) => {
        removeFromStore(id);
        const remainData = installed.filter(individual => individual.id !== id)
        setInstalled(remainData)
        toast('Uninstall Sucessfully')
    };

      if (loading) return  <p className='flex justify-center mt-[4em]'><span className=" loading loading-infinity loading-xl"></span></p>
    return (
        <div>
            <h3 className='text-3xl font-bold text-center mt-3'>Your Installed Apps</h3>
            <p className=' md:text-sm opacity-80 text-center mt-3 px-10 md:px-0'>Explore All Trending Apps on the Market developed by us</p>

            <div >
                <div className='flex justify-between items-center mb-2 px-6 md:p-1.5'>
                    <h3 className='font-bold'> {installed.length} Apps Found</h3>
                    <button className="btn" popoverTarget="popover-1" style={{ anchorName: "--anchor-1" } }>
                        Sort By Download Size
                    </button>

                    <ul className="dropdown menu w-52 rounded-box bg-base-100 shadow-sm"
                        popover="auto" id="popover-1" style={{ positionAnchor: "--anchor-1" }}>
                        <li><a onClick={() => handleSort('HL')}>High-Low</a></li>
                        <li><a onClick={() => handleSort('LH')}>Low-High</a></li>
                    </ul>
                </div>


                <div>
                    <div>
                        {
                            installed.map(single => <Installed single={single} handleRemove={handleRemove}></Installed>)
                        }
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InstallList;