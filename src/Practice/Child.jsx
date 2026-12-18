import React from "react";
function  Child({name}){

    console.log("Redering child component.......")
    return (<> 
    
    <h3>Hello,{name}</h3>
    
    </>)
}
export default React.memo(Child);