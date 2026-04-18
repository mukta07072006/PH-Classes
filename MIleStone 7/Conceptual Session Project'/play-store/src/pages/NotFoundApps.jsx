import React from 'react';
import notFound from '../assets/images/error-404.png'

const NotFoundApps = () => {
    return (
         <div className='flex justify-center text-center items-center flex-col'>
                    <img src={notFound} alt="" className='max-w-[50vh] mt-30'/>
                    <h1 className='text-2xl font-semibold my-3'>Apps Not Found</h1>
                    <a href="/apps"><h1 className='text-purple-700 underline btn'>
                        Back to Apps
                        </h1></a>
                </div>
    );
};

export default NotFoundApps;