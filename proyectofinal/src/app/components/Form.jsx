"use client"
import {useRef} from "react"
import { servicesCrearProducto, servicesUpdate } from "@/services/compraService";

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

        // const objectPayload={
        //     "nombre": "nuviel",
        //     "descripcion":"vemoss",
        //     "precio": 15.2,
        //     "categoria":"producto de belleza",
        // }

        const objectPayload={
            "nombre": nameRef.current.value,
            "descripcion":descriptionRef.current.value,
            "precio":parseFloat(priceRef.current.value),
            "categoria":categoryRef.current.value,
        }
    const response=servicesCrearProducto(objectPayload);
};
const handlerUpdate=async ()=>{
    
        const objectUpadatePayload={
            "id":"3",
            "first_name": 'Santiago',
            "last_name_f":"Rios",
            "phone":"5126348716"
        }
        const response= await servicesUpdate(objectUpadatePayload);
    };
    return(
        <div>
            <input ref={nameRef} type="text"/>
            <input ref={descriptionRef} type="text"/>
            <input ref={priceRef} type="number"/>
            <input ref={categoryRef} type="text"/>
            <button onClick={handlerButton}>Enviar</button>
            <button onClick={handlerUpdate}>Actualizar</button>
        </div>
    )
}