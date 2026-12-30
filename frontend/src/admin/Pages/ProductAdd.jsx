
import { useState } from "react";
import { createProduct } from "../Services/productService";
import {
    PackagePlus,
    UploadCloud,
    ImagePlus,
    X,
    IndianRupee,
    Tag,
    FileText
} from "lucide-react";

export default function ProductAdd() {

    const [formData, setFormData] = useState({
        name: "",
        price: "",
        category: "all",
        brand:"",
        stock:"",
        description: ""
    });

    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);

    const categories = [
        "Electronics",
        "Fashion",
        "Furniture",
        "Grocery",
        "Sports",
        "Books",
        "Toys"
    ];

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleImageChange = (e) => {
        const selectedImages = Array.from(e.target.files);

        setImages(prev => [
            ...prev,
            ...selectedImages
        ].slice(0, 5));

        e.target.value = "";
    };

    const removeImage = (index) => {
        setImages(images.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.category === "all") {
            alert("Please select a category");
            return;
        }

        if (images.length === 0) {
            alert("Please select at least one image");
            return;
        }

        const formdata = new FormData();

        formdata.append("name", formData.name);
        formdata.append("price", formData.price);
        formdata.append("brand", formData.brand);
        formdata.append("stock", formData.stock);
        formdata.append("category", formData.category);
        formdata.append("description", formData.description);

        images.forEach((image) => {
            formdata.append("images", image);
        });
       

        try {
            setLoading(true);
            
            const response = await createProduct(formdata);
            
            console.log(response);
            alert("Product created successfully!");
            
            setFormData({
                name: "",
                price: "",
                category: "all",
                brand:"",
                stock:"",
                description: ""
            });
            setImages([]);

        } catch (error) {
            console.log(error.response?.data || error.message);
            alert("Product creation failed!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <div>
                <div className="flex items-center gap-3">
                    <div className="bg-orange-100 text-primary p-3 rounded-xl">
                        <PackagePlus size={27} />
                    </div>

                    <div>
                        <h1 className="text-2xl md:text-3xl font-extrabold text-secondary">
                            Add New Product
                        </h1>
                        <p className="text-gray-500 text-sm mt-1">
                            Add a new product to your Shopzy store.
                        </p>
                    </div>
                </div>
            </div>

            {/* Form Card */}

            <form
                onSubmit={handleSubmit}
                className="bg-white border border-gray-100 shadow-sm rounded-2xl overflow-hidden"
            >

                {/* Card Heading */}

                <div className="px-6 md:px-8 py-5 border-b bg-gray-50/70">
                    <h2 className="text-lg font-bold text-secondary">
                        Product Information
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Enter your product details below.
                    </p>
                </div>

                <div className="p-6 md:p-8 space-y-6">

                    {/* Product Name */}

                    <div>
                        <label className="block text-sm font-semibold text-secondary mb-2">
                            Product Name *
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            
                            onChange={handleChange}
                            placeholder="Enter product name"
                            required
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-orange-100 transition"
                        />
                    </div>

                    {/* Price and Category */}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className="block text-sm font-semibold text-secondary mb-2">
                                Product Price *
                            </label>

                            <div className="relative">
                                <IndianRupee
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    type="number"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    placeholder="Enter price"
                                    min="0"
                                    required
                                    className="w-full border border-gray-200 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-orange-100 transition"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-secondary mb-2">
                                Product Category *
                            </label>

                            <div className="relative">
                                <Tag
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                    className="w-full appearance-none border border-gray-200 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-orange-100 bg-white"
                                >
                                    <option value="all">
                                        Select Category
                                    </option>

                                    {categories.map((cat, index) => (
                                        <option
                                            key={index}
                                            value={cat.toLowerCase()}
                                        >
                                            {cat}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            
                        </div>

                    </div>
                    
                    {/* brand stock*/}
  
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className="block text-sm font-semibold text-secondary mb-2">
                               Product Brand*
                            </label>

                            <div className="relative">
                                <input
                                    type="text"
                                    name="brand"
                                    value={formData.brand}
                                    required
                                    onChange={handleChange}
                                    placeholder="Enter Brand Name"
                                
                                    className="w-full border border-gray-200 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-orange-100 transition"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-secondary mb-2">
                               Stock*
                            </label>

                              <div className="relative">
                                <input
                                    type="number"
                                    name="stock"
                                    required
                                    value={formData.stock}
                                    onChange={handleChange}
                                    placeholder="Stock Quantity"
                                  
                                    className="w-full border border-gray-200 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-orange-100 transition"
                                />
                            </div>

                            
                        </div>

                    </div>
                    
                    {/* Image Upload */}

                    <div>
                        <label className="block text-sm font-semibold text-secondary mb-2">
                            Product Images *
                        </label>

                        <label className="flex flex-col items-center justify-center border-2 border-dashed border-orange-200 bg-orange-50/50 hover:bg-orange-50 hover:border-primary rounded-2xl p-8 cursor-pointer transition">

                            <div className="bg-orange-100 text-primary p-4 rounded-full mb-3">
                                <UploadCloud size={30} />
                            </div>

                            <p className="font-semibold text-secondary">
                                Click to upload images
                            </p>

                            <p className="text-sm text-gray-500 mt-1">
                                PNG, JPG or JPEG (Maximum 5MB each)
                            </p>

                            <p className="text-xs text-primary font-semibold mt-2">
                                Maximum 5 images
                            </p>

                            <input
                                type="file"
                                accept="image/png,image/jpeg,image/jpg"
                                multiple
                                onChange={handleImageChange}
                                className="hidden"
                            />
                        </label>

                        {/* Image Preview */}

                        {images.length > 0 && (
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-5">

                                {images.map((image, index) => (
                                    <div
                                        key={`${image.name}-${index}`}
                                        className="relative group"
                                    >
                                        <img
                                            src={URL.createObjectURL(image)}
                                            alt={image.name}
                                            className="w-full h-28 object-cover rounded-xl border"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => removeImage(index)}
                                            className="absolute -top-2 -right-2 bg-red-500 text-white p-1.5 rounded-full shadow hover:bg-red-600"
                                        >
                                            <X size={15} />
                                        </button>

                                        <p className="text-xs text-gray-500 truncate mt-2">
                                            {image.name}
                                        </p>
                                    </div>
                                ))}

                            </div>
                        )}
                    </div>

                    {/* Description */}

                    <div>
                        <label className="block text-sm font-semibold text-secondary mb-2">
                            Product Description *
                        </label>

                        <div className="relative">
                            <FileText
                                size={18}
                                className="absolute top-4 left-4 text-gray-400"
                            />

                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Write something about your product..."
                                required
                                rows={5}
                                className="w-full border border-gray-200 rounded-xl pl-11 pr-4 py-3 outline-none resize-none focus:border-primary focus:ring-2 focus:ring-orange-100 transition"
                            />
                        </div>
                    </div>

                </div>

                {/* Footer Buttons */}

                <div className="px-6 md:px-8 py-5 bg-gray-50 border-t flex flex-col-reverse sm:flex-row justify-end gap-3">

                    <button
                        type="button"
                        onClick={() => {
                            setFormData({
                                name: "",
                                price: "",
                                category: "all",
                                description: ""
                            });
                            setImages([]);
                        }}
                        className="px-6 py-3 rounded-xl border border-gray-300 text-secondary font-semibold hover:bg-gray-100 transition"
                    >
                        Reset
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary rounded-xl"
                    >
                        <ImagePlus size={19} />
                        {loading ? "Creating..." : "Create Product"}
                    </button>

                </div>

            </form>
        </div>
    );
}
