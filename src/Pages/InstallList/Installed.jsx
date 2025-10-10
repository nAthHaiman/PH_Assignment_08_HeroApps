import React from 'react';
import downloadIcon from '../../assets/icon-downloads.png'
import ratingIcon from '../../assets/icon-ratings.png'


const Installed = ({ single , handleRemove }) => {

    const number = single.downloads
    let numberDownload = number / 1000000



    return (
        <div className='bg-white flex flex-col md:flex-row justify-between mb-4 p-4 md:p-3 items-center border-1 border-blue-200/80 rounded-2xl '>
            <div className='flex  gap-10 md:gap-4 items-center mb-3 md:mb-0 
            '>
                <img className='w-[120px] h-[70px]' src={single.image} alt="" />
                <div>
                    <h3 className='mb-3'>{single.title}</h3>
                    <div className='flex gap-6 items-center'>
                        <div className='flex items-center' >
                            <img className='h-[16px] w-[16px]' src={downloadIcon} alt="" />
                            <p className='text-[#00D390] font-bold'>{numberDownload}M</p>
                        </div>
                        <div className='flex items-center' >
                            <img className='h-[16px] w-[16px]' src={ratingIcon} alt="" />
                            <p className='text-[#FF8811] font-bold'>{single.ratingAvg}</p>
                        </div>
                        <p>{single.size}MB</p>
                    </div>
                </div>
            </div>
            <button onClick={()=>handleRemove(single.id)} className="btn btn-success text-white  flex mx-auto md:mx-0">Uninstall</button>

        </div>
    );
};

export default Installed;