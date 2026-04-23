"use client"
import {useRef, useState} from "react"
import { servicesCrearProducto } from "@/services/productoService";
import { servicesOllama } from "@/services/ollamaService";
import { promptProducto } from "../api/ia/prompt";

export const Generator =()=>{
    const promptRef= useRef();
    const [iaProductos, setIAProductos] = useState([]);
    
    const invocarOllama=async () => {
        const prompt = promptRef.current.value;
        const promptCompleto= promptProducto(prompt);
        
        
        const response=await servicesOllama(promptCompleto);
    
        try {
            const iaProducto = JSON.parse(response);
            setIAProductos([iaProducto]);
            alert("Procesando")
        } catch (error) {
            console.error("Error parseando JSON:", error);
            console.log(response);
            alert("Intente otro Producto");
        }
    };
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
        }
        const response=servicesCrearProducto(objectPayload);
        alert("Registrado")
    };
    
        

    return(<div className="form">
            <div className="form">
                <input ref={promptRef} type="text" placeholder="PROMPT PRODUCTO"/>
                <button onClick={invocarOllama}>Ideas con Ollama</button>

            </div>

            <input ref={nameRef} type="text" placeholder="NOMBRE" defaultValue= {iaProductos.length > 0 ? iaProductos[0].nombre : ""}/>
            <input ref={descriptionRef} type="text" placeholder="DESCRIPCION" defaultValue= {iaProductos.length > 0  ? iaProductos[0].descripcion : ""}/>
            <input ref={priceRef} type="number" placeholder="PRECIO" defaultValue= {iaProductos.length > 0  ? iaProductos[0].precio : ""}/>
            <input ref={categoryRef} type="text" placeholder="CATEGORIA" defaultValue={iaProductos.length > 0  ? iaProductos[0].categoria : ""}/>
            {/* <p>`${response.msj}`</p> */}
            <button onClick={handlerButton}>Enviar</button>
                
        </div>
    )
}