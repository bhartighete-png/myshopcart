import { useParams } from "react-router-dom";
import Products from "../Data/Products";
import { useContext } from "react";
import { CartContext } from "./CartProvider";
function ProductDetails()
{
        const {addToCart}=useContext(CartContext);

   const {id} =useParams();
  const productinfo= Products.find((p)=>p.id==id);
                                    //   1===3
                                    //2===3
                                    //3===3
    return (<div className="card" style={{marginLeft:"400px",marginTop:"50px"}}>
    
            <h2>This is Product Details Page</h2>
  
            {/* <h3>Id:{p.id}</h3> */}
            <img src={productinfo.image} width="200px"/>
            <h3>Name:{productinfo.name}</h3>
            <h3>Price:{productinfo.price}</h3>
            <button onClick={()=>{addToCart(productinfo)}}>Add Product to cart</button>
            </div>)
            
}
export default ProductDetails;