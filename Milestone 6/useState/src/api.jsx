import { Suspense, use, useEffect, useState } from "react"
import Display  from "./single.jsx";

export default function users(){
    

    const [players, setPlayers] = useState([]);

  
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then(data => setPlayers(data))
    },[]);


    return (
            
            <div>
                <h1>Users: {players.length}</h1>
            {
                players.map(player => <Display key={player.id} players ={player}></Display>)
            }
            </div>
    )



}
// import { Suspense, use } from "react"
// import Display  from "./single.jsx";

// export default function users({response}){
//     console.log(response);

  
//     const users = use(response)
//     console.log(users);


//     return (
            
//             <div>
//                 <h1>Users: {users.length}</h1>
//             {
//                 users.map(user => (<Display key={user.id} user={user}></Display>))
//             }
//             </div>
//     )



// }