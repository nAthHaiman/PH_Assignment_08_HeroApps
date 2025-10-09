import React from 'react';
import TrendingPlace from './TrendingPlace';
import { Link } from 'react-router';

const Trending = ({ data }) => {
    return (
        <div>
            <div className='text-center mt-10'>
                <h3 className='text-3xl font-bold mb-3'>Trending Apps</h3>
                <p className='text-sm opacity-80'>Explore All Trending Apps on the Market developed by us</p>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4  justify-items-center mx-auto gap-2 md:mt-6 gap-y-3'>
                {
                    data.map(singleData => <TrendingPlace singleData={singleData}></TrendingPlace>)
                }
            </div>
            <div className='flex justify-center'>
                <Link to='/apps' ><button className='btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white mt-4 '>Show All</button>
                </Link>
            </div>

        </div>

    );
};

export default Trending;