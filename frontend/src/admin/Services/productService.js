import api from "../../api/api";

const token = localStorage.getItem("token");
export const createProduct = async(productData)=>{
 const response = await api.post("/product/create",productData,{
    headers:{
        Authorization:`Bearer ${token}`
    }
 });
 return response.data;
}

export const fetchProducts =async()=>{
    const response = await api.get("/product/");
    return response.data;
}
export const searchProduct=async(search)=>{
    const response = await api.get(`/product?q=${search}`)
    return response.data;
}
export const searchCategory=async(cat)=>{
const response = await api.get(`/product?category=${cat}`)
    return response.data;
}

export const updateProduct = async(id,formData)=>{
    const response = await api.post(`product/update/${id}`,formData);
    return response.data;
}
