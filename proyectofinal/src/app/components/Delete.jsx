"use client"
import {useRef, useState} from "react"
import { servicesCrearProducto, servicesUpdate, verProductosGET } from "@/services/productoService";
import { servicesOllama } from "@/services/ollamaService";
import { promptProducto } from "../api/ia/prompt";

export const Delete =()=>{

    
    const idRef= useRef();
    const [productoEdit, setProductoEdit] = useState(null);

    const viewButton2=async()=>{
            const id =idRef.current.value;
            const response= await unProducto(id);
            setProductoEdit(response);
        };
    
    const handlerUpdate=async ()=>{
        
        const objectUpadatePayload={
                "bit_status":0
            }
            const response= await servicesUpdate(objectUpadatePayload);
        };
        
    

    return(<div className="form">
                <input ref={idRef} type="number" placeholder="ID DEL PRODUCTO A ELIMINAR"/>
                <button onClick={viewButton2}>Enviar</button>

                <div className="card" key={productoEdit.id}>
                    {productoEdit.id} ::: {productoEdit.nombre} ::: {productoEdit.descripcion} ::: ${productoEdit.precio} ::: {productoEdit.categoria} ::: {productoEdit.creando_en}
                </div>

                <button onClick={handlerUpdate}>Eliminar</button>

        </div>
    )
}