import { useState } from "react";
import "./Login.css";
import API from "./logApi";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/login", formData);

      // Save token (JWT)
      localStorage.setItem("token", res.data.token);

      alert("Login successful");
      navigate("/dashboard"); 
    } catch (error) {
      alert(error?.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <p>Please login to your account</p>

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />

        <button type="submit">Login</button>

        <div className="login-footer">
          <span>Don’t have an account?</span>
          <a href="/registration"> Register</a>
        </div>
      </form>
    </div>
  );
};

export default Login;
