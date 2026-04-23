"use client"
import {useRef, useState} from "react"
import {  servicesUpdate, unProducto } from "@/services/productoService";


export const Delete =()=>{

    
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
                "status":"0"
            }
            const response= await servicesUpdate(objectUpadatePayload);
            alert("Eliminado")
        };
        
    

    return(<div className="form">
                <input ref={idRef} type="number" placeholder="ID DEL PRODUCTO A ELIMINAR"/>
                <button onClick={viewButton2}>Enviar</button>

            

                <div className="card" key={productoEdit ? productoEdit.id:""}>
                    {productoEdit ? `${productoEdit.nombre} :::  ${productoEdit.descripcion} ::: ${productoEdit.precio} ::: ${productoEdit.categoria} ::: ${productoEdit.creado_en} ::: Status: ${productoEdit.status}` : ""}
                </div>

                <button onClick={handlerUpdate}>Eliminar</button>

        </div>
    )
}