import  { useState } from "react";
import { useNavigate } from "react-router-dom";


function Login() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "12345") {

      localStorage.setItem("login", "true");
      navigate("/dashboard");

    } else {
      setError("Invalid Username or Password");
    }
  };

  return (

    <div className="login-page">

      <div className="login-card">

        <h2>Welcome Back!</h2>

        <p className="login-subtitle">
          Please login to your account
        </p>

        <form onSubmit={handleLogin}>

          <div className="input-group">

            <label>Username</label>

            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

          </div>

          <div className="input-group">

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

          </div>

          {error && <p className="error">{error}</p>}

          <button className="login-btn" type="submit">
            Login
          </button>

        </form>

        <p className="login-footer">
          Welcome to MyWebsite
        </p>

      </div>

    </div>

  );
}

export default Login;