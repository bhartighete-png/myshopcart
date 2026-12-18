import { Link } from "react-router-dom";
function NavBar()
{
    return(<div className="navbar">


            <div className="nav_links">
            <Link to="/" >Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/cart">Cart</Link>
            </div>
            </div>)
}
export default NavBar;