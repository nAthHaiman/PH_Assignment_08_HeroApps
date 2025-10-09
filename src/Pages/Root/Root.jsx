import React from 'react';
import Header from '../../Components/Header/Header';
import { Outlet } from 'react-router';
import { ToastContainer } from 'react-toastify';
import Footer from '../../Components/Footer/Footer';


const Root = () => {


    return (
        <div className='max-w-[1300px]  mx-auto md:mx-auto bg-[#F5F5F5] px-3'>
            <Header></Header>
            <Outlet></Outlet>
            <Footer></Footer>
            <ToastContainer></ToastContainer>
        </div>

    );
};

export default Root;