import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Book from './Book'
import Greeting from './Greeting'
import ProductCard from './Components/ProductCard'

import ChangeName from './ChangeName'
import ChangeName2 from './ChangeName2'
import { BrowserRouter } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import Home from './Pages/Home'
import Login from './Pages/Login'
import Register from './Pages/Register'
import NavBar from './Components/NavBar'
import ProductDetails from './Components/ProductDetails'
import UseEffect_Ex from './Practice/UseEffect_Ex'
import UseEffect_Ex2_API from './Practice/UseEffect_Ex2_API'
import CartProvider from './Components/CartProvider'
import Cart from './Components/Cart'
import Counter_UseReducer from './Components/counter_UseReducer'
import Ex_UseReducer from './Components/Ex_UseReducer'
import Child from './Practice/Child'
import { useMemo } from 'react'
function App() {
      const[count,setCount]=useState(0);
      const[number,setNumber]=useState(4);
      
      const result=useMemo(()=>{
              console.log("Calculating Square......");
               return number*number;
              },[number])
   
  return (<>
        <BrowserRouter>

        {/* <UseEffect_Ex></UseEffect_Ex> */}
        {/* <UseEffect_Ex2_API></UseEffect_Ex2_API> */}
        <CartProvider>
        {/* <Counter_UseReducer></Counter_UseReducer> */}
        <NavBar/>
        
        {/* <h3>Count : {count}</h3>
        <h3>Result : {result}</h3>
        <Child name="Aayush"/>

        <button onClick={()=>setCount(count+1)}>Increment</button> */}
        {/* <Ex_UseReducer></Ex_UseReducer> */}
        <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/product/:id" element={<ProductDetails/>}/>
        <Route path="/cart" element={<Cart/>}/>
        </Routes>
        </CartProvider>
        {/* <ProductCard id={100} name={"Mobile"} price={20000}></ProductCard> */}
         {/* <ProductCard id={product.id} name={product.name} price={product.price}></ProductCard> */}

        </BrowserRouter>
        
        </>)
}
export default App

// normal function
function Greet()
{
  return (<> <h3>Good Afternoon students</h3></>)
}

//Arrow function
const Greet2=()=>{
  return (<><h3>Good Afternoone every one</h3></>)
}
//anonymous function

const Greet3=function ()
{
  return (<><h2>This is Anonymous function</h2></>)
}