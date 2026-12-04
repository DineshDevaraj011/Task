import axiosInstance from "./axioslnstance";

const apiService ={
    get : async (URL,params = {}) =>{
        const response =await axiosInstance.get(URL,{params});
    return response.data;
    },
    post : async (URL,data) =>{
const response=await axiosInstance.post(URL,data);
return response.data;
},
put : async (URL,data) =>{

    const response =await axiosInstance.put(URL,data);
    return response.data;
},
patch : async (URL,data)=>{
    const reponse = await axiosInstance.patch(URL,data);
    return reponse.data;
},
delete : async (URL,data)=>{
    const response =await axiosInstance.delete(URL,data);
    return response.data;
},
};

export default apiService;

