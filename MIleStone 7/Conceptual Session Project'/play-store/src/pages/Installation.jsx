import React, { useContext } from 'react';
import { ContextProvider } from '../components/Contexts/Contexts';

const Installation = () => {
    const {installedApp, setInstalledApp} = useContext(ContextProvider)
    console.log(installedApp);
    
    return (
        <div>
            {
                installedApp.map((app)=>{
                    return <div
              className="flex gap-4 items-center container mx-auto mt-10 justify-between shadow p-4 rounded-md bg-slate-100 mb-4"
            >
              <div className='flex items-center gap-4'>
                <img src={app.image} className="h-[80px] w-auto" alt="" />
                <h2 className="font-semibold text-2xl">{app.title}</h2>
              </div>
              <button
                className="btn bg-secondary text-white"
                // onClick={() => handleUninstall(app)}
              >
                Uninstall
              </button>
            </div>
                })
            }
        </div>
    );
};

export default Installation;