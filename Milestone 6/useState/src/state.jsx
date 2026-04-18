import { useState } from "react"

export default function (){

    const [runs, setRuns] = useState(0)

    function addOne(){
        const newRun = runs + 1;
        setRuns(newRun)
    }
    function addFour(){
        const newRun = runs + 4;
        setRuns(newRun)
    }

    function reset (){
        setRuns(0)
    }
    return (
        <>
        <h1>Name: hasan</h1>
        <h2>Runs: {runs} </h2>
        <button style={{
            maxWidth: "100px",
        }} onClick={addOne}>1</button>
        <button onClick={addFour}>4</button>
         <button onClick={reset}>Reset</button>
        </>
       
    )
}