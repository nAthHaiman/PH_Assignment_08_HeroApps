import React, { useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import downloadIcon from '../../assets/icon-downloads.png'
import ratingIcon from '../../assets/icon-ratings.png'
import reviewIcon from '../../assets/icon-review.png'
import RatingChart from '../../Components/RatingChart/RatingChart';
import { addToStore } from '../../Utilities/Utilities';
import useApplications from '../../Hook/Hook';


const AppDetails = () => {

    //ekhane id ta dynamically ashbe tai erkm dekhano lagbe must
    const { loading } = useApplications();

    const { id } = useParams();
    const intId = parseInt(id);
    const data = useLoaderData();

    const clickData = data.find(singleData => singleData.id === intId);
    console.log(clickData);


    const [select, setSelect] = useState(false);

    const handleInstall = (id) => {
        setSelect(true);
        addToStore(id);
        
    }

    const number = clickData.downloads
    let numberDownload = number / 1000000

    const number2 = clickData.reviews
    let numberReview = number2 / 1000



      if (loading) return  <p className='flex justify-center mt-[4em]'><span className=" loading loading-infinity loading-xl"></span></p>

    return (
        <div>
            <div className='mt-[60px] px-9 pb-10 flex flex-col md:flex-row  items-center gap-10 border-b-2 border-gray-400/40'>
                <img className='h-[250px] x' src={clickData.image} alt="" srcset="" />
                <div className='w-full '>
                    <div className=' border-b-2 border-gray-300/50 mb-5' >
                        <h3 className='text-center md:text-left text-3xl font-bold mb-2'>{clickData.title}</h3>
                        <p className=' text-center md:text-left mb-5'>Developed By : <span className=' bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent font-bold'>{clickData.companyName}</span></p>
                    </div>

                    <div className=' flex justify-center md:justify-start gap-9'>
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
                    <button disabled={select} onClick={() => handleInstall(id)} className="btn btn-success text-white mt-4 flex mx-auto md:mx-0">{select ? 'Installed' :
                        `Install Now (${clickData.size} MB) `} </button>
                </div>
            </div>
            <div>
                <RatingChart clickData={clickData} ></RatingChart>
            </div>
            <div className='mt-[60px] pl-9'>
                <h3 className='text-xl font-bold mb-3'>Description</h3>
                <p>{clickData.description}</p>
            </div>
        </div>
    );
};

export default AppDetails;