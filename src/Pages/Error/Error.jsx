import React from 'react';
import errorImg from '../../assets/error-404.png'
import { Link } from 'react-router';

const Error = () => {
    return (
        <div className='text-center mt-[4em] my-auto text-2xl'>
            <img className='mx-auto' src={errorImg} alt="" />
            <h3>Oops, page not found!</h3>
            <p>The page you are looking for is not available.</p>
            <Link to='/'>
                <button className='btn mt-1.5 p-3 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white'>Go Back</button>
            </Link>

        </div>
    );
};

export default Error;