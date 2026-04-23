"use client"
import {useState} from "react"
import { verProductosGET } from "@/services/productoService";


export const List =()=>{

    const [productos, setProductos] = useState([]);
    
    const viewButton=async()=>{
        const response= await verProductosGET();
        setProductos(response);
    };
    
    

    return(<>
            <div>
                    <button onClick={viewButton}>Ver productos</button>

                    {productos.map((producto) => (
                        <div className="card" key={producto.id}>
                            {producto.id} ::: {producto.nombre} ::: {producto.descripcion} ::: ${producto.precio} ::: {producto.categoria} ::: {producto.creando_en}
                        </div>
                    ))}

            </div>
        </>
    )
}