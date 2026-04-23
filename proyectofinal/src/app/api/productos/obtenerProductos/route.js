import { supabase } from "../../../../../lib/supabase"

export async function GET() {
    try {
        const {data, error}=await supabase
                                    .from('productos')
                                    .select('*')
                                    .eq('status', 1);

        if (data) {
            return Response.json({
                ok: true,
                mensaje: "Conexion exitosa",
                data: data
                    })
            
        }else{
            return Response.json(
            {ok: true,
            mensaje: "Conexion exitosa",
            data: error
            }
        )
        }
                                    
    } catch (error) {
        return Response.json(
            {ok: false,
            mensaje: error
            }
        )
    }
                


}

