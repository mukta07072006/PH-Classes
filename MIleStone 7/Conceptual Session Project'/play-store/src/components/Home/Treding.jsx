
import AppsCard from '../ui/trendingAppsCard.jsx'
import { Link } from 'react-router';
import useApps from '../../hook/useApps.jsx';


const Treding = () => {


    // const [Apps, setApps] = useState([])
    // const [loading, setLoading] = useState(true)
    // console.log(Apps , "Apps");

    // useEffect(()=>{
    //     const datafetch = async ()=> {
    //         const res = await fetch("/data.json")
    //         const data = await res.json()
    //         console.log(data);

    //         setTimeout(() => {
    //             setApps(data)
    //             setLoading(false)
    //         }, 2000);
               
            
    //     }
    //     datafetch()
    // },[])

    const {Apps, loading} = useApps()
        

    return (
        <div className='text-center container mx-auto'>
             <h1 className='font-3xl font-bold'>Trending Apps</h1>
             <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aut sapiente totam eum reprehenderit, numquam nemo quos eaque quod voluptas, nostrum distinctio, officiis adipisci aperiam odio porro delectus! Explicabo quos, dolor veritatis debitis reprehenderit, libero atque alias nostrum doloremque est ipsum nemo quas saepe pariatur quo iste quod excepturi aliquid consectetur?</p>

                {
                    loading? <span className="loading loading-spinner text-primary"></span>:
                    <div className='grid grid-cols-1 lg:grid-cols-4 gap-9 justify-center mt-20'>


             {
                Apps.slice(0,8).map((app, ind)=>{
                    return <AppsCard app={app} key={ind}/>
                    
                })
             }
        </div>
                }
                    <Link to={"/apps"}>
                    
                <button className='btn bg-accent text-center mt-3 text-white font-semibold'>View All</button>
                    </Link>
        </div>
        
    );
};

export default Treding;