import React from 'react';
import Banner from '../Banner/Banner';
import Banner2 from '../Banner2/Banner2';
import Trending from '../../Components/Trending/Trending';
import { useLoaderData } from 'react-router';

const Home = () => {

    const alldata = useLoaderData();
    const data= alldata.slice(0,8)
    return (
        <div>
            <Banner></Banner>
            <Banner2></Banner2>
            <Trending data={data}></Trending>
        </div>
    );
};

export default Home;