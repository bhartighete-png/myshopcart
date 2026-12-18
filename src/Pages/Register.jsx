import { useState } from "react";
function Register()
{
    const[name,setName]=useState();
    const[email,setEmail]=useState();
    const[pass,setPass]=useState();
    const handleChange=(e)=>{
       
        alert("Your Registration done successfully......"+name+" "+email+" "+pass);
         e.preventDefault();

    }
    return(<>
    <h2>This is Register Component</h2>
     <form onSubmit={handleChange}>
        <input type="text" name="name" placeholder="Enter Name"
         onChange={(e)=>setName(e.target.value)}/>

        <input type="email" name="email" placeholder="Enter Email"
        onChange={(e)=>setEmail(e.target.value)}/>

        <input type="password" name="pass" placeholder="Enter Password"
        onChange={(e)=>setPass(e.target.value)}/>

        <input type="submit"  value="Register"/>
        <p>{name}-----{email}----{pass}</p>
    </form>
    
    </>)
}
export default Register