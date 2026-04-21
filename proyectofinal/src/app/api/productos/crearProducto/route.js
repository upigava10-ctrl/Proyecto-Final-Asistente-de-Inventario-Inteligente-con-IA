import { supabase } from "../../../../../lib/supabase";

export async function POST(request) {
    const body= await request.json();
    console.log(body)
    const objectPayload={
        nombre:body.nombre,
        descripcion:body.descripcion,
        precio:body.precio,
        categoria: body.categoria,
        creado_en: body.creado_en
    }
    try {

        const {data,error}= await supabase 
                                    .from('productos')
                                    .insert(objectPayload)
                                    .select('*')
                                    .single()

            if (data) {
                return Response.json({data});
            }else{
                return Response.json({error});
            }
            } catch (error) {
                console.log(error);
            }


}