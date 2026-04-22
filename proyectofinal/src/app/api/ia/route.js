import { postPromptOllama } from "./CallOllama.js";
import { promptProducto } from "./prompt.js";

export const POST= async(req)=>{


    try {
        const body = await req.json();
        const prompt = promptProducto(body);

        const response=await postPromptOllama(prompt);

        console.log(response)
        return Response.json(response)
    } catch (error) {
        console.log(error)
    }
}
