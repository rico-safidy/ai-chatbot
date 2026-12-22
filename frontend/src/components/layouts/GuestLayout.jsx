import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import Login from "../auth/Login";
import Register from "../auth/Register";
import { useAuth } from "../../context/useAuth";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function GuestLayout() {
  const { isReady } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isReady || !location.state?.requireLogin) return;

    document.getElementById("loginModal")?.showModal();
    navigate(location.pathname, { replace: true, state: null });
  }, [isReady, location.pathname, location.state, navigate]);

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
