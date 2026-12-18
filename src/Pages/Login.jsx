import { useState } from "react";
function Login()
{

const[user,setUser]=useState({email:"",pass:""});

const setValues=(e)=>{
            
                setUser({...user,[e.target.name]:e.target.value})
  }
  const handleChange=(e)=>
  {
    e.preventDefault();
  }
    return(<><h2>This is Login Component</h2>
         <form onSubmit={handleChange}>
        

        <input type="email" name="email" placeholder="Enter Email"
        onChange={setValues}/>

        <input type="password" name="pass" placeholder="Enter Password"
        onChange={setValues}/>

        <input type="submit"  value="Login"/>
       <p>{user.email}-------{user.pass}</p>
    </form>
    
    
    </>)
}
export default Login