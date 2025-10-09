import React from 'react';
import logoImg from '../../assets/logo.png'
import { FaInstagram , FaWhatsapp , FaGithub } from "react-icons/fa";
import { FaXTwitter , FaLinkedin } from "react-icons/fa6";

const Footer = () => {
    return (
        <div className=" flex justify-between bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white p-10 mt-4 mx-auto items-center">
            <div>
                <div className='flex items-center'>
                    <img className='w-[30px] h-[30px]' src={logoImg} alt="" />
                    <h3 className='text-2xl font-semibold'>HERO.IO</h3>
                </div>
                <h3 className='mt-2'>Developed By : <span className='font-bold'> Team Programming Hero</span></h3>
            </div>
            <div>
                <h3 className='text-xl font-semibold mb-2'>
                    Connect With Us
                     </h3>
                    <div className='grid grid-cols-5 gap-1'>
                        <FaInstagram />
                        <FaWhatsapp />
                        <FaLinkedin />
                        <FaGithub />
                        <FaXTwitter />
                    </div>
               
            </div>



        </div>
    );
};

export default Footer;