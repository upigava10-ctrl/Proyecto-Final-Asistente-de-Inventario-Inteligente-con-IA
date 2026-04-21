import { supabase } from "../../../../../lib/supabase";

export async function PUT(request) {
    
    const body= await request.json();
    console.log(body);
    const {id, ...updates}=body;

    if (!id) {
        return Response.json({ok:false, error:'Id necesario'})
    }
    

    const {data,error}= await supabase 
                                .from('productos')
                                .update(updates)
                                .eq('id',id)
                                .select()
                                .single()
    return Response.json({data})

}
