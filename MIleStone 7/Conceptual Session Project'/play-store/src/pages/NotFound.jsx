import React from 'react';
import notFound from '../assets/images/error-404.png'

const NotFound = () => {
    return (
        <div className='flex justify-center items-center flex-col'>
            <img src={notFound} alt="" className='max-w-[50vh] mt-30'/>
            <a href="/"><h1 className='text-purple-700 underline'>
                Back to Home Page
                </h1></a>
        </div>
    );
};

export default NotFound;