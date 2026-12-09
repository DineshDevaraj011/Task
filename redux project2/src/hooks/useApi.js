import {useDispatch} from 'react-redux';
import { useCallback } from 'react';
import { startLoading, stopLoading } from '../features/loader/loaderSlice';


const useApi = ()=>{
    const dispatch=useDispatch();

    const execute =useCallback(
        async (apiFunction)=>{
            dispatch(startLoading());

        try{
            const result=await apiFunction();
            return result;
        }
        catch(error){
            console.error("Api error",error);
            throw error;
        }
        finally{
            dispatch(stopLoading());
        }
        },
        [dispatch]
    );     
    return {execute} ;
};
export default useApi;