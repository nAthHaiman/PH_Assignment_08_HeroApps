import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import downloadIcon from '../../assets/icon-downloads.png'
import ratingIcon from '../../assets/icon-ratings.png'
import reviewIcon from '../../assets/icon-review.png'


const AppDetails = () => {

    //ekhane id ta dynamically ashbe tai erkm dekhano lagbe must
    const { id } = useParams();
    const intId = parseInt(id);
    const data = useLoaderData();

    const clickData = data.find(singleData => singleData.id === intId);
    console.log(clickData);


    const number = clickData.downloads
    let numberDownload = number / 1000000

    const number2 = clickData.reviews
    let numberReview = number2 / 1000


    return (
        <div>
            <div className='mt-[60px] flex  items-center gap-10 border-b-2 border-gray-400/40'>
                <img className='h-[250px]' src={clickData.image} alt="" srcset="" />
                <div className='w-full'>
                    <h3>{clickData.title}</h3>
                    <p className='border-b-2 border-gray-300/50 mb-5'>Developed By : {clickData.companyName}</p>
                    <div className=' flex gap-9'>
                        <div>
                            <img className='h-max-[40px] w-max-[40px]' src={downloadIcon} alt="" />
                            <p className='mt-2 text-[15px] opacity-80'>Downloads</p>
                            <p className='text-[25px] font-bold mt-0'>{numberDownload}M</p>
                        </div>
                        <div>
                            <img className='h-max-[40px] w-max-[40px]' src={ratingIcon} alt="" />
                            <p className='mt-2 text-[15px] opacity-80'>Average Ratings</p>
                            <p className='text-[25px] font-bold mt-0'>{clickData.ratingAvg}</p>
                        </div>
                        <div>
                            <img className='h-max-[40px] w-max-[40px]' src={reviewIcon} alt="" />
                            <p className='mt-2 text-[15px] opacity-80'>Top Reviewrs</p>
                            <p className='text-[25px] font-bold mt-0'>{numberReview}K</p>
                        </div>
                    </div>
                    <button className="btn btn-success text-white mt-4">Install Now ({clickData.size} MB)</button>
                </div>
            </div>
        </div>
    );
};

export default AppDetails;