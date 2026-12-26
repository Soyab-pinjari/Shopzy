import { useState } from "react";

export default function ProductAdd() {
    const [formData,setFormData]=useState({
        name:"",
        price:"",
        category:"all",
        description:""
    })
    console.log(formData);
 const categories=[
    "Electronics",
    "Fashion",
    "Furniture",
    "Grocery",
    "Sports",
    "Books",
    "Toys"
 ]
    const handleChange = (e) => {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value
    });
};

    const handleSubmit = (e) => {
        e.preventDefault();
            const formdata = new FormData();
        console.log("Product Created");
    };
    return (
        <div className="min-h-screen flex justify-center mt-9 mb-9 items-center">

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 border-2 p-10 w-[80%] rounded-xl max-w-lg">

                <h1 className="text-3xl mb-5 font-bold text-center md:text-3xl sm:text-3xl">
                    Add Product
                </h1>

                <label className=" text-xl sm:text-lg md:text-lg lg:text-lg">
                    Product Name
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="border-2 p-2 w-full  rounded"
                    />
                </label>

                <label className=" text-xl sm:text-lg md:text-lg lg:text-lg">
                    Price
                    <input
                          type="number"
                        name="price"
                        value={formData.price}
                         onChange={handleChange}
                        className="border-2 p-2 w-full rounded"
                    />
                </label>

              
                <select name="category"
        value={formData.category.toLowerCase()}
        onChange={handleChange} className="border-2 p-2 rounded  text-xl sm:text-lg md:text-lg lg:text-lg">
            
                       <option value="all">Select Category</option>
                    {categories.map((cat,index)=>(
                        <option key={index} value={cat.toLowerCase()}>{cat}</option>
                    ))}
                </select>
                  
              <label className="block">
    <span className="text-lg font-semibold text-gray-700">
        Select Product Image
    </span>

    <div className="mt-2 flex flex-col items-center justify-center 
        w-full h-40 border-2 border-dashed border-blue-300 
        rounded-xl bg-blue-50 hover:bg-blue-100 
        hover:border-blue-500 transition cursor-pointer">

        <div className="text-4xl text-blue-500 mb-2">
            <i className="fa-solid fa-cloud-arrow-up"></i>
        </div>

        <p className="text-sm font-semibold text-gray-700">
            Click to upload image
        </p>

        <p className="text-xs text-gray-500 mt-1">
            PNG, JPG or JPEG (Max 5MB)
        </p>

        <input
            type="file"
            accept="image/*"
            className="hidden"
        />
    </div>
</label>
                <label className=" text-xl sm:text-lg md:text-lg lg:text-lg" >
                    Description
                    <textarea name="description" value={formData.description}  onChange={handleChange} className="border-2 p-2 w-full h-[100px] rounded" />
                </label>

                <button
                    type="submit"
                    className="bg-blue-500 text-white p-2 rounded cursor-pointer hover:bg-blue-400"
                >
                    Create
                </button>

            </form>
        </div>
    );
}