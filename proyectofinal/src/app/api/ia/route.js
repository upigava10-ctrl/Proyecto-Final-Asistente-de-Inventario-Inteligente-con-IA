import { postPromptOllama } from "./CallOllama.js";

export const POST= async(req)=>{


    try {
        const {prompt} = await req.json();

        console.log(prompt);

        const response=await postPromptOllama(prompt);

        console.log(response)
        return Response.json(response)
    } catch (error) {
        console.log(error)
    }
}
