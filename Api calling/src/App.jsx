
import { BrowserRouter, Routes, Route, Link , } from "react-router-dom";


import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";





function App() {
  
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Products</Link>
        {" | "}
        <Link to="/addproducts">Add Product</Link>
      </nav>

      <Routes>
         
        <Route path="/" element={<Products/>} />
        <Route path="/addproducts" element={<AddProduct />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
