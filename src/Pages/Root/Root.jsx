import React from 'react';
import Header from '../../Components/Header/Header';
import { Outlet } from 'react-router';
import { ToastContainer } from 'react-toastify';


const Root = () => {


    return (
        <div className='max-w-[1300px] mx-auto'>
            <Header></Header>
            <Outlet></Outlet>

            <ToastContainer></ToastContainer>
        </div>

    );
};

export default Root;