"use client"
import {useRef, useState} from "react"
import { servicesCrearProducto, servicesUpdate, verProductosGET } from "@/services/productoService";
import { servicesOllama } from "@/services/ollamaService";
import { promptProducto } from "../api/ia/prompt";

export const Form =()=>{
    const nameRef= useRef();
    const descriptionRef= useRef();
    const priceRef= useRef();
    const categoryRef= useRef();

    const handlerButton=async ()=>{
        console.log(nameRef.current.value);
        console.log(descriptionRef.current.value);
        console.log(priceRef.current.value);
        console.log(categoryRef.current.value);
        
        const objectPayload={
            "nombre": nameRef.current.value,
            "descripcion":descriptionRef.current.value,
            "precio":parseFloat(priceRef.current.value),
            "categoria":categoryRef.current.value,
            "creando_en":dateRef.current.value,
        }
        const response=servicesCrearProducto(objectPayload);
    };
    
    const [productos, setProductos] = useState([]);
    
    const viewButton=async()=>{
        const response= await verProductosGET();
        setProductos(response);
    };
    
    
    const idRef= useRef();
    const handlerUpdate=async ()=>{
        
        const objectUpadatePayload={
                "id":idRef.current.value,
                "nombre": nameRef.current.value,
                "descripcion":descriptionRef.current.value,
                "precio":parseFloat(priceRef.current.value),
                "categoria":categoryRef.current.value,
            }
            const response= await servicesUpdate(objectUpadatePayload);
        };
        
    const promptRef= useRef();
    const [iaProductos, setIAProductos] = useState([]);

    const invocarOllama=async () => {
        const prompt = promptRef.current.value;
        const promptCompleto= promptProducto(prompt);
        
        
        const response=await servicesOllama(promptCompleto);

        try {
            const iaProducto = JSON.parse(response);
            setIAProductos([iaProducto]);
        } catch (error) {
            console.error("Error parseando JSON:", error);
            console.log(response);
            alert("Intente otro Producto");
        }
    };

    return(<>
            <div>
                <input ref={nameRef} type="text" placeholder="NOMBRE"/>
                <input ref={descriptionRef} type="text" placeholder="DESCRIPCION"/>
                <input ref={priceRef} type="number" placeholder="PRECIO"/>
                <input ref={categoryRef} type="text" placeholder="CATEGORIA"/>
                <button onClick={handlerButton}>Enviar</button>

                <input ref={idRef} type="number" placeholder="ID DEL PRODUCTO A EDITAR"/>
                <button onClick={handlerUpdate}>Actualizar</button>

                <div>
                    <button onClick={viewButton}>Ver productos</button>

                    {productos.map((producto) => (
                        <p key={producto.id}>
                            {producto.id}- {producto.nombre} - {producto.descripcion} - ${producto.precio} - {producto.categoria} - {producto.creando_en}
                        </p>
                    ))}
                </div>
                
                <div>
                    <input ref={promptRef} type="text" placeholder="PROMPT PRODUCTO"/>
                    <button onClick={invocarOllama}>Ideas con Ollama</button>

                        {iaProductos.map((producto) => (
                        <p key="1">
                            {producto.nombre} - {producto.descripcion} - ${producto.precio} - {producto.categoria}
                        </p>
                    ))}
                        
                    
                </div>
            </div>
        </>
    )
}