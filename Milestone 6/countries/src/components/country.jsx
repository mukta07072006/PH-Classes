
import { useState } from 'react';
import Object from '../components/object'



export default function Country({country,setVisited}){
    // console.log(country);
    // const currencies = country.currencies.currencies
    // console.log(country);
    console.log(setVisited);
    const [isVisited, setIsVisited] = useState(false)

    const visited =()=>{
        setIsVisited(!isVisited)
        setVisited(country)
    }


    
    return(
        
        <div className="card bg-base-100 w-96 shadow-sm border-1 border-white p-5">
            <div className='max-w-94 max-h-40 flex justify-center items-center overflow-hidden'>

                <img
                src={country.flags.flags.png}
                alt="Flag" />
            </div>

            <div className="card-body">
                <h2 className="text-3xl font-bold">{country.name.official}</h2>
                <div className="flex gap-3 flex-wrap">
                <div className="bg-white w-fit text-black px-3 rounded-sm">Area: {country.area.area}</div>
                <div className="bg-white w-fit text-black px-3 rounded-sm">Capital: {country.capital.capital}</div>
                <div className="bg-white w-fit text-black px-3 rounded-sm">Population: {country.population.population} </div>
                <div className="bg-white w-fit text-black px-3 rounded-sm">Region: {country.region.region} </div>
                </div>
            </div>
            <button className={`btn ${isVisited? `btn-success` : `btn-error`}`} onClick={visited}>{isVisited? 'Visited':'Not Visited Yet'}</button>
        </div>
    )
}