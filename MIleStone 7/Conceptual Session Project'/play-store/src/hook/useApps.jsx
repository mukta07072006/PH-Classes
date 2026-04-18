import React, { useEffect, useState } from 'react';

const useApps = () => {

    const [Apps, setApps] = useState([])
    const [loading, setLoading] = useState(true)
    console.log(Apps , "Apps");

    useEffect(()=>{
        const datafetch = async ()=> {
            const res = await fetch("/data.json")
            const data = await res.json()
            console.log(data);

            setTimeout(() => {
                setApps(data)
                setLoading(false)
            }, 2000);
               
            
        }
        datafetch()
    },[])
    return {Apps, loading}
};

export default useApps;