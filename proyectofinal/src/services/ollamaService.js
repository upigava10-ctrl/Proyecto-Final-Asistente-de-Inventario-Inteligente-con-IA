import axios from "axios";



export const servicesOllama=async (prompt)=>{
    const response= await axios.post("/api/ia/",{prompt})
    return response.data.message.content
}
