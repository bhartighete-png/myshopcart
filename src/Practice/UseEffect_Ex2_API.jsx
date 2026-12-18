import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";     
function UseEffect_Ex2_API()
{
    var[products,setProducts]=useState([]);
    useEffect(() => {
        axios.get('https://fakestoreapi.com/products')
            .then((response) => {
                setProducts(response.data);
            })
     }, []);
    return (<div>
        <h3>ECommerse App</h3>
        <div className="product_container">
            {products.map((p)=>(
                <div className="card">
                    <img src={p.image} alt="" width="300px"/>
                    <h2>{p.title}</h2>
                    <h2>{p.price}</h2>
                    <h2>{p.category}</h2>
                </div>   

             ))}
        </div>

    </div>)
}
export default  UseEffect_Ex2_API;

// npm install axios