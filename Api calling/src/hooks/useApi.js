import { useState } from "react";

const useApi =(apiFUnction) =>{
    const [data,setData]=useState(null);
    const [loading,setLoading]=useState(false);
    const [error,setError]=useState(null);


    const request =async(...args) =>{
        try{
            setLoading(true);
            setError(null);

            const result = await apiFUnction(...args);
            setData(result);
            return result;
        }catch(err){
            setError(err.response?.data.message || err.message ||"something went wrong");
            throw err;
        }
        finally{
            setLoading(false);
        }
    };
    return{
        data,
        loading,
        error,
        request
    };
};

export default useApi;