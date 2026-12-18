import { createContext } from "react";
import { useState } from "react";
export const CartContext=createContext();

function CartProvider({children})
{
    const[cart,setCart]=useState([]);

    //Add to cart - it will add prouct into ncart
    //Delete from cart - to remove product from cart

    const addToCart=(product)=>{
        setCart([...cart,{...product,quantity:1}]);
    }
    const removeFromCart=(id)=>{
            setCart(cart.filter(item=>item.id!==id))
    }

    return (<CartContext.Provider
    value={{cart,addToCart,removeFromCart}}>
                 {children}
        </CartContext.Provider>)
}
export default CartProvider;