import React from 'react';
import downloadIcon from '../../assets/icon-downloads.png'
import ratingIcon from '../../assets/icon-ratings.png'
import { Link } from 'react-router';
const TrendingPlace = ({ singleData }) => {

    // console.log(singleData)

    const number = singleData.downloads
    let numberM = number / 1000000

    return (
        <div>
             <Link to={`/appdetails/${singleData.id}`}>
            <div className="px-2.5 pt-2 card bg-base-100 w-75 h-65 shadow-2xl border-gray-300 border-1 rounded-2xl">
                <figure>
                    <img className='h-40 w-80' 
                        src={singleData.image}
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title mx-auto">{singleData.title}</h2>
                    <div className="card-actions flex justify-between gap-20 mt- ">
                        <p className='bg-[#E8F5EB] flex justify-center items-center gap-1.5'><span><img className='h-[20px] w-[20px]' src={downloadIcon} alt="" srcset="" /></span>{numberM} M </p>
                        <p className='bg-[#FFF0E1] flex justify-center items-center gap-1.5'><span><img className='h-[20px] w-[20px]' src={ratingIcon} alt="" srcset="" /></span>{singleData.ratingAvg}</p>
                    </div>
                </div>
            </div>
            </Link>
            
        </div>
    );
};

export default TrendingPlace;