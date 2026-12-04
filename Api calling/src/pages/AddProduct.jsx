import { useState } from "react";
import apiService from '../api/apiService'
import useApi from "../hooks/useApi";


function Addproducts(){
    const [title,setTitle]=useState("");
    const [body,setBody]=useState("");

    const{
        loading,
        error,
        request
    }=useApi(apiService.post)

    const handleSubmit =async(e)=>{
        e.preventDefault();

        try{
            const result=await request("/products",{
                title,
                body,
                userId :1
            });
            alert("product added Sucessfully");
            console.log(result);
            setTitle("");
            setBody("");
            
        }catch(err){
            console.log(err);
            
        }
    };
    return(
          <div>
      <h1>Add Product</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <br /><br />

        <textarea
          placeholder="Enter description"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <br /><br />

        <button disabled={loading}  onClick={()=>request("/products")}>
          {loading ? "Submitting..." : "Add Product"}
        </button>
      </form>

      {error && <p>{error}</p>}
    </div>
    );
}
export default Addproducts;