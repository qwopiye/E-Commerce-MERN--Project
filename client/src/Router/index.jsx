import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../Pages/Home/Home";
import Cart from "../Pages/Card/card";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/register";
import ProductCard from "../Pages/Card/card";
import Logout from "../Pages/Logout/error";
import Navber from "../Pages/Layouts/Navber";
import Checkout from "../PaymentCheckout/paymentcheckout";


const Index = () => {
  return (
    <BrowserRouter>
      <Navber/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registration" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="logout" element={<Logout />} />
        <Route path="/payment" element={<Checkout/>}/>
      </Routes>
    </BrowserRouter>
  );
};

export default Index;
