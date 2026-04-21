import { postPromptOllama } from "./CallOllamaService";

export const GET= async()=>{


    try {
        const prompt="Genera un producto con base en la siguiente descripción Café artesanal orgánico Devuelve el resultado en formato JSON mínimo con nombre,descripcion precio";
        const response=await postPromptOllama(prompt);

        console.log(response)
        return Response.json(response)
    } catch (error) {
        console.log(error)
    }
}
