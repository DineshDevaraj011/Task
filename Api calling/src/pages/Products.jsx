
import { useEffect } from "react";
import apiService from "../api/apiService";
import useApi from "../hooks/useApi";

function Products() {
  const {
    data,
    loading,
    error,
    request
  } = useApi(apiService.get);

  useEffect(() => {
    request("/products");
  }, []);

  if (loading) {
    return <h2>Loading products...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div>
      <h1>Products List</h1>

      {data?.slice(0, 10).map((item) => (
        <div key={item.id}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </div>
      ))}
    </div>
  );
}

export default Products;
