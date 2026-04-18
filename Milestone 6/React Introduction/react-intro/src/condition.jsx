export default function Task({Names, isDone, duration}){
    // if (isDone === true){
    //     return (
    //     <p style={{
    //                 backgroundColor: "green",
    //                 borderRadius: "10px",

    //             }}>true</p>
    //         )       
    // }
    // return (
    //     <>
    //     <h1>{Names}</h1>,
    //     <h2>{duration}</h2>
    //     </>
    // )

    // return isDone ? <li>Done: {Names} duration: {duration}</li> : <li>Do Now: {Names}</li>
    // return isDone && <li style={{
    //     padding: "5px 10px",
    //     borderRadius: "25px",
    //     backgroundColor: "green"
    // }}>Done</li>
    return isDone || <li style={{
        padding: "5px 10px",
        borderRadius: "25px",
        backgroundColor: "green"
    }}>Done</li>
}