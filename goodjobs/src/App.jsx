

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Layout from "./components/layout";
import PrivateRoute from "./components/PrivateRoute";
import Login from "./pages/login";
import Home from "./pages/home";
import Dashboard from "./pages/Dashboard";
import 'bootstrap/dist/css/bootstrap.min.css';
import Product from "./pages/Product";
import './App.css'

function App() {

  return (
    <BrowserRouter>

      <Routes>

        {/* Public Login Route */}
        <Route path="/login" element={<Login />} />

        {/* Common Layout */}
        <Route element={<Layout />}>

          {/* Public Home Route */}
          <Route path="/" element={<Home />} />

          {/* Protected Routes */}
          <Route element={<PrivateRoute />}>

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />
               <Route
              path="/product"
              element={<Product />}
            />

          </Route>

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;