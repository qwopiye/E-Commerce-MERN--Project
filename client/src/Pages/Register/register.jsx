import { useState } from "react";
import API from "./api";
import "./Register.css";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  console.log("Sending:", formData);

  try {
    const res = await API.post("/register", formData);
    console.log("Success:", res.data);
    alert(res.data.message);
  } catch (error) {
    console.error("Error:", error.response || error);
    alert(error?.response?.data?.message || "Registration failed");
  }
};

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          required
        />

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

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
          required
        />

        <textarea
          name="address"
          placeholder="Address"
          rows="3"
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
