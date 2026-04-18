import React, { useContext, useState } from 'react';
import { useParams } from 'react-router';
import useApps from '../hook/useApps';
import notFound from '../assets/images/error-404.png'
import { ContextProvider } from '../components/Contexts/Contexts';

const AppsDetails = () => {



    const { id } = useParams();
    const { Apps, loading } = useApps();

    // 1. Check if the hook is still fetching data
    if (loading) {
        return <div className="flex w-full container mx-auto mt-10 flex-col gap-4">
  <div className="skeleton h-32 w-full"></div>
  <div className="skeleton h-4 w-28"></div>
  <div className="skeleton h-4 w-full"></div>
  <div className="skeleton h-4 w-full"></div>
</div>;
    }

    const expectedApps = Apps.find((app) => app.id == id);


      const {installedApp, setInstalledApp} = useContext(ContextProvider)

    const setInstalledTrue = ()=>{
        setInstalledApp([...installedApp, expectedApps])
    }

    console.log(installedApp);

    // 2. Check if the app actually exists in the array
    if (!expectedApps) {
        return <div className='flex justify-center text-center items-center flex-col'>
                            <img src={notFound} alt="" className='max-w-[50vh] mt-30'/>
                            <h1 className='text-2xl font-semibold my-3'>Apps Not Found</h1>
                            <a href="/apps"><h1 className='text-black bg-purple-300 btn'>
                                Back to Apps
                                </h1></a>
                        </div>
    }

  

    // 3. Now it is safe to access expectedApps properties
    return (
        <div className="container mx-auto">
            <div className="shadow p-6 space-y-2 text-center">
                <img
                    src={expectedApps.image}
                    alt={expectedApps.title}
                    className="mx-auto h-[250px] w-auto"
                />
                <h2 className="font-semibold text-3xl">{expectedApps.title}</h2>
                <p>
                    Developed by:{" "}
                    <span className="font-semibold text-3xl text-purple-500">
                        {expectedApps.companyName}
                    </span>{" "}
                </p>
                <button onClick={()=>setInstalledTrue()} className="btn bg-purple-500 text-white">
                    Install now
                </button>
            </div>
        </div>
    );
};

export default AppsDetails;