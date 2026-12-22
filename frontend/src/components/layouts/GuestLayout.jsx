import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import Login from "../auth/Login";
import Register from "../auth/Register";
import { useAuth } from "../../context/useAuth";

function GuestLayout() {
  const { isReady } = useAuth();

  return (
    <>
      <Navbar />
      <main className="">
        <Outlet />
        
        {isReady && <Login />}
        {isReady && <Register />}
      </main>
      <Footer />
    </>
  );
}

export default GuestLayout;
