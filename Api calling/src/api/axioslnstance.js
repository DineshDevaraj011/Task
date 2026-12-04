import axios from 'axios';

const axiosInstance = axios.create({
    baseURL :"https://fakestoreapi.com",
    timeout :10000,
    headers : {
        "Content-Type":"application/json"
    }
});

axiosInstance.interceptors.request.use(
    (config) =>{
        const token =localStorage.getItem("Token")
        if (token) {
            config.headers.Authorization =`Bearer ${token}`;
        }
        console.log("request Sent :",config.url);
        return config;
        
    },
    (error)=>{
        return Promise.reject(error);
    }
);

axiosInstance.interceptors.response.use(
    (response) =>{
        console.log("response received :",response.status);

        return response
        
    },
    (error) =>{
        if (error.response){
            if(error.reponse.status ===401){
                console.log("Unauthorized ! please Login");
                
            }
            if(error.response.status === 500){
                console.log('server error');
                
            }
            else if(error.request){
                console.log("No response from server");
                
            }else{
                console.log("request error",error.message);
                
            }
            return Promise.reject(error)
        }
    }
);

export default axiosInstance;