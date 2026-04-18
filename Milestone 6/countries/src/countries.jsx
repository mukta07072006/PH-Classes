import { use, useState } from "react";
import Country from "./components/country";

export default function Countries({response}){
    // console.log(response);
    const data = use(response);
    const allData =data.countries;
    // console.log(allData.cca3.cca3);

    const [visited, setVisited] = useState([]);
    const countVisited =(country)=>{
        console.log('Clicked');
        const image = country.flags.flags.png;
        const newVisited = [...visited, image]
        setVisited(newVisited)
       
    }
    return(
        <>
        <h1 className="font-bold text-4xl text-center">Total Countries: {allData.length}</h1>
        <h1 className="font-bold text-xl mt-5 text-center">Total Visited Countries: {visited.length}</h1>
        <ol className="flex gap-3 justify-center">
            {
                visited.map(img=><img className="h-5" src={img}></img>)
            }
        </ol>
        <div className="flex gap-4 mt-10 flex-wrap justify-center">

        {
            allData.map(country => <Country key={country.cca3.cca3} setVisited={countVisited} country={country}></Country>)
        }
        </div>
        </>
    )}