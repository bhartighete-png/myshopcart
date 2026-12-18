import { useState } from "react";
function ChangeName2()
{

    var [name,setName]=useState("Aayush");
    var nameChange=()=>{
        setName("Sameer");
       
    }
    console.log(name);
    return (<>
          <button onClick={nameChange}>Click Here</button>
            
             <h3>Name : {name}</h3>
    
           </>)
}
export default ChangeName2;