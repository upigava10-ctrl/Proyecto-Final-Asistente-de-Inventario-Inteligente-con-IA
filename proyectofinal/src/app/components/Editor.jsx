"use client"
import {useRef, useState} from "react"
import { servicesUpdate, unProducto } from "@/services/productoService";


export const Editor =()=>{
       
    const nameRef= useRef();
    const descriptionRef= useRef();
    const priceRef= useRef();
    const categoryRef= useRef();
    
    const idRef= useRef();
    const [productoEdit, setProductoEdit] = useState(null);

    const viewButton2=async()=>{
        const id =idRef.current.value;
        const response= await unProducto(id);
        setProductoEdit(response);
        alert("Procesando")
    };
    const handlerUpdate=async ()=>{
        
        const objectUpadatePayload={
                "id":idRef.current.value,
                "nombre": nameRef.current.value,
                "descripcion":descriptionRef.current.value,
                "precio":parseFloat(priceRef.current.value),
                "categoria":categoryRef.current.value,
            }
            const response= await servicesUpdate(objectUpadatePayload);
            alert("Actualizado")
        };
        

    return(<div className="form">
                <input ref={idRef} type="number" placeholder="ID DEL PRODUCTO A EDITAR"/>
                <button onClick={viewButton2}>Enviar</button>

                <input ref={nameRef} type="text" placeholder="NOMBRE" defaultValue={productoEdit ? productoEdit.nombre : ""}/>
                <input ref={descriptionRef} type="text" placeholder="DESCRIPCION" defaultValue={productoEdit ? productoEdit.descripcion : ""}/>
                <input ref={priceRef} type="number" placeholder="PRECIO" defaultValue={productoEdit ? productoEdit.precio : ""}/>
                <input ref={categoryRef} type="text" placeholder="CATEGORIA" defaultValue={productoEdit ? productoEdit.categoria : ""}/>
                <button onClick={handlerUpdate}>Actualizar</button>

        </div>
    )
}