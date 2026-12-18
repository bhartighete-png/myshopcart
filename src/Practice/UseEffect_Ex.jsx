import { useEffect } from "react";
import { useState } from "react";
function UseEffect_Ex()
{

    useEffect(()=>{alert("Good Afternoon students....")},[])
    var[counter,setCounter]=useState(0);
    var increment=()=>{
        setCounter(counter+1);
    }
    return (<>
    <h2>Example of UseEefect</h2>
    <h3>{counter}</h3>
    <button onClick={increment}>+</button>
    </>)
}
 export default UseEffect_Ex;