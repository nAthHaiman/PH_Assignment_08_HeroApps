import React from 'react';

import playStoreImg from '../../assets/play.png'
import appStoreImg from '../../assets/app.png'

const Banner = () => {
    return (
        <div>
            <div className="hero min-h-30  md:min-h-[300px] lg:min-h-[350px] mx-auto">
                <div className="hero-content text-center">
                    <div className="max-w-4xl">
                        <h1 className="text-4xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold max-w-2xl mx-auto">We Build
                            <span className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'> Productive</span> Apps</h1>
                        <p className="py-4 text-sm opacity-80">
                            At HERO.IO , we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.Our goal is to turn your ideas into digital experiences that truly make an impact.
                        </p>
                        <div className='flex gap-2 justify-center'>
                            <a href="https://play.google.com/store/games?hl=en" target="_blank">
                            <button className="btn btn-outline px-4 py-6 w-[130px]  md:w-[135px] lg:w-[140px] xl:w-[150px]"><span><img className='h-[30px] w-[30px]' src={playStoreImg} alt="" /></span> Google Play</button></a>

                           <a href="https://www.apple.com/app-store/" target="_blank"><button className="btn btn-outline px-4 py-6 w-[130px]  md:w-[135px] lg:w-[140px] xl:w-[150px]"><span><img className='h-[30px] w-[30px]' src={appStoreImg} alt="" /></span>App Store</button></a>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;