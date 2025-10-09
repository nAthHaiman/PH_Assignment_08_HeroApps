import React from 'react';
import banImg from '../../assets/hero.png'
const Banner2 = () => {
    return (
        <div>
            <img className='max-w-[300px] md:max-w-[350px] lg:max-w-[380px] xl:max-w-[400px] mx-auto' src={banImg} alt="" />
            <div class="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white text-center py-6 md:py-10 rounded-xl max-w-[380px] md:max-w-full mx-auto">
                <h2 class="text-2xl md:text-4xl font-bold mb-4 md:mb-8">
                    Trusted By Millions, Built For You
                </h2>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
                    <div>
                        <h3 class="text-3xl md:text-5xl font-bold">29.6M</h3>
                        <p class="text-sm md:text-base">Total Downloads</p>
                        <p class="text-xs md:text-sm opacity-80">21% More Than Last Month</p>
                    </div>

                    <div>
                        <h3 class="text-3xl md:text-5xl font-bold">906K</h3>
                        <p class="text-sm md:text-base">Total Reviews</p>
                        <p class="text-xs md:text-sm opacity-80">46% More Than Last Month</p>
                    </div>

                    <div>
                        <h3 class="text-3xl md:text-5xl font-bold">132+</h3>
                        <p class="text-sm md:text-base">Active Apps</p>
                        <p class="text-xs md:text-sm opacity-80">31 More Will Launch</p>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Banner2;