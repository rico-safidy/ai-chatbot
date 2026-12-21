import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import Login from "../auth/Login";
import Register from "../auth/Register";

function GuestLayout() {
  return (
    <>
      <Navbar />
      <main className="">
        <Outlet />
        
        <Login />
        <Register />
      </main>
      <Footer />
    </>
  );
}

export default GuestLayout;
