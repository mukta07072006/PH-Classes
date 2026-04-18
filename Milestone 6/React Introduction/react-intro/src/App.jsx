import './App.css'
import Todo from './condition.jsx'
import Array from './array.jsx'
import Object from './object.jsx'

function App() {


  const Arrays = ["HTML", "CSS6", "JavaScript", "React"]

  const singers = [
    {name: "Moshud Muktadir", age: "20", id: "1"},
    {name: "Fahad", age: "23", id: "2"},
    {name: "Karim", age: "28", id: "3"},
    {name: "Tahsan", age: "30", id: "4"}
  ]

  return (
    <>

      {
        singers.map(singer => <Object name={singer.name} age={singer.age} id={singer.id}></Object> )
      }


     {
      Arrays.map(item => <Array items={item}></Array>)
     }

    </>
  )
}

function Students({name, skill}){
  return (
    <div style={{
      border: "1px solid green",
      borderRadius: "10px",
      maxWidth: "400px",
      padding: "10px",
      marginTop: "20px"
    }}>
    <h2> My Name is: {name}</h2>
    <p>My Skill is: {skill}</p>
    </div>
    
  )
}

function Players({name , age}){
  return(
    <div style={{
      padding: "20px",
      borderRadius: "30px",
      border: "2px solid yellow"
    }}>
      <p>Player Name</p>
      <p>{name}</p>
      <p>Player Age</p>
      <p>{age}</p>
    </div>
  )
}

function Recording({Name, Catagory}){
  return (
    <div style={{
      backgroundColor: "skyblue",
      color: "blue",
      marginTop: "10px",
      padding: "20px",
      borderRadius: "25px"
    }}>
      <h1>{Name}</h1>
      <p>{Catagory}</p>
    </div>
  )
}
export default App
