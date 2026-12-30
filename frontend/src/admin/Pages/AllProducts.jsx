
import { useEffect, useState } from "react"
import { fetchProducts } from "../Services/productService";

function AllProducts() {

    const [products,setProducts]=useState([]);
    console.log(products);
    const getProducts=async()=>{
        try {
            const response = await fetchProducts();
        setProducts(response.products);
        } catch (error) {
            console.log(error);
        }
        
    }
  useEffect(()=>{
getProducts();
  },[])
  return (
    
<div className="w-full p-4 md:p-6">

  <div className="mb-7">
    <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800">
      Products
    </h1>
    <p className="text-sm text-gray-500 mt-1">
      Manage and organize your store products
    </p>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

    {products?.map((product, id) => (

      <div
        key={product._id || id}
        className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
      >

        <div className="relative overflow-hidden bg-gray-100">

          <img
            src={
              product.images?.length
                ? `http://localhost:3000${product.images[0]}`
                : "/no-image.png"
            }
            className="w-full h-52 object-cover "
            alt={product.name}
          />

          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-orange-600 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm capitalize">
            {product.category}
          </span>

        </div>

        <div className="p-4">

          <h2 className="text-lg font-bold text-gray-800 truncate">
            {product.name}
          </h2>

          <p className="text-sm text-gray-500 mt-1 line-clamp-2 min-h-10">
            {product.description}
          </p>

          <div className="flex justify-between items-center mt-4">

            <div>
              <p className="text-xs text-gray-400">Price</p>
              <p className="text-xl font-extrabold text-orange-600">
                ₹{product.price}
              </p>
            </div>

            <div className="text-right">
              <p className="text-xs text-gray-400">Stock</p>
              <p className={`text-sm font-bold ${
                product.stock > 0 ? "text-green-600" : "text-red-500"
              }`}>
                {product.stock > 0
                  ? `${product.stock} Available`
                  : "Out of stock"}
              </p>
            </div>

          </div>

          <div className="flex gap-3 mt-5 pt-4 border-t border-gray-100">

            <button
              className="flex-1 bg-orange-50 text-orange-600 hover:bg-orange-600 hover:text-white font-semibold py-2.5 rounded-xl transition-all duration-200"
            >
              Edit
            </button>

            <button
              className="flex-1 bg-red-500 text-white hover:bg-red-600 hover:text-white font-semibold py-2.5 rounded-xl transition-all duration-200"
            >
              Delete
            </button>

          </div>

        </div>
      </div>

    ))}

  </div>

</div>

  )
}

export default AllProducts
