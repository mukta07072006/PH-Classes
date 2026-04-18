import React from 'react';
import useApps from '../hook/useApps';
import { Link } from 'react-router';
import AppsCard from '../components/ui/trendingAppsCard.jsx'

const Apps = () => {
    const {Apps, loading} = useApps()
    return (
       <div className='text-center container mx-auto'>
             <h1 className='font-3xl font-bold'>Trending Apps</h1>
             <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aut sapiente totam eum reprehenderit, numquam nemo quos eaque quod voluptas, nostrum distinctio, officiis adipisci aperiam odio porro delectus! Explicabo quos, dolor veritatis debitis reprehenderit, libero atque alias nostrum doloremque est ipsum nemo quas saepe pariatur quo iste quod excepturi aliquid consectetur?</p>

                {
                    loading? <span className="loading loading-spinner text-primary"></span>:
                    <div className='grid grid-cols-1 lg:grid-cols-4 gap-9 justify-center mt-20'>


             {
                Apps.map((app, ind)=>{
                    return <AppsCard app={app} key={ind}/>
                    
                })
             }
        </div>
                }
                    
        </div>
    );
};

export default Apps;