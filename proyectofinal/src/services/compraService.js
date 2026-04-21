import axios from "axios";

const URL= "./api/productos/"

export const servicesCrearProducto=async (payload)=>{
    const url=`${URL}crearProducto`
    const response= await axios.post(url, payload)
    console.log(response)
    return response
}
export const servicesUpdate=async (payload)=>{
    const url=`${URL}editarProducto`
    const response= await axios.put(url, payload)
    console.log(response)
    return response
}