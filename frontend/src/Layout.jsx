import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Products from "./Pages/Products";
import ProductAdd from "./admin/Pages/ProductAdd";


export default function Layout(){
    return(
        <>
        <Navbar/>
        <Home/>
        <Products/>
        <Footer/>
    
        </>
    )
}