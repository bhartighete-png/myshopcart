
import ProductCard from "../Components/ProductCard"
import Products from "../Data/Products";
function Home()
{
   
    return(<div className="product_container">
        {/* <h2>This is Home Component</h2> */}
       
        {Products.map((p)=>(
            <ProductCard p={p}></ProductCard>
        ))}

    </div>)
}
export default Home