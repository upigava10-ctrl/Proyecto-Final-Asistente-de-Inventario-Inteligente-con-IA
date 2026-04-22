import axios from "axios";


const URL= "./api/ia/";

export const servicesOllama=async (prompt)=>{
    const response= await axios.post(URL,{prompt})
    console.log(response.data.message.content)
    return response.data.message.content
}
