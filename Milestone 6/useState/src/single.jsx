export default function display({players}){

    const {name, email} = players
    return(
        <div className="card">
            <h4>Name: {name}</h4>
            <h4>Name: {email}</h4>
        </div>
    )
}