import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

function GuestLayout() {
  return (
    <>
      <Navbar />
      <main className="w-full max-w-7xl mx-auto py-8">
        <Outlet />
      </main>
    </>
  );
}

export default GuestLayout;
