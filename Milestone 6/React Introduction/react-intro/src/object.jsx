export default function Singers({name, age, id}){
    return <div style={{
        padding: "20px",
        border: "2px solid white"
    }}>
        <h1>{name}</h1>
        <p>{age}</p>
        <p>{id}</p>
    </div>
}