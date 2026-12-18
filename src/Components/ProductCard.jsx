import {useNavigate } from "react-router-dom";

function ProductCard({p})
{
const navigate=useNavigate();
    
return (<div className="card">
{/* <h3>Id:{p.id}</h3> */}
<img src={p.image} width="200px"/>
<h3>Name:{p.name}</h3>
<h3>Price:{p.price}</h3>

<button onClick={()=>navigate(`/product/${p.id}`)}>See More Details</button>
</div>)
}
export default ProductCard;