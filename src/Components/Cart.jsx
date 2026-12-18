import { CartContext } from "./CartProvider";
import { useContext } from "react";
function Cart()
{

    const {cart,removeFromCart}=useContext(CartContext);
    return (<div className="c_container">
    
    {cart.map(p=>(
       <div className="cart">
        <img src={p.image} alt="" width="150px"></img>
        <h3>Name:{p.name}</h3>
        <h3>Price:{p.price}</h3>
        <h3>Quentity:{p.quantity}</h3>
        <button className="remove" onClick={()=>{removeFromCart(p.id)}}>Remove Product</button>
       </div>
        ))}
        
    </div>)
}
export default Cart