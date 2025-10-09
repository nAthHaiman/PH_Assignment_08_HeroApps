import React from 'react';
import { Bar, BarChart, XAxis, YAxis } from 'recharts';

const RatingChart = ({ clickData }) => {

    console.log(clickData);
    const ratings = clickData.ratings;
    console.log(ratings)
    return (

        <div className='mt-6 pl-9 border-b-2 border-gray-400/40 pb-2'>
            <h3 className='text-xl font-bold mb-3 pl-0'>Ratings</h3>
            <BarChart layout='vertical' width={window.innerWidth * 0.7} height={300} data={ratings}>
                <XAxis type="number" dataKey="count" />
                <YAxis type="category" dataKey="name" />
                <Bar dataKey="count" fill="#FF8C00" barSize={20} />
            </BarChart>
        </div>


    );
};

export default RatingChart;