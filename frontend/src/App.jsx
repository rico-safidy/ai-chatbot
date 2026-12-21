import { BrowserRouter, Route, Routes } from "react-router-dom";
import GuestLayout from "./components/layouts/GuestLayout";
import AuthenticatedLayout from "./components/layouts/AuthenticatedLayout";
import Conversation from "./pages/Conversation";
import Home from "./pages/Home";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<GuestLayout />}>
            <Route path="/" element={<Home />} />
          </Route>
          <Route element={<AuthenticatedLayout />}>
            <Route path="/conversation" element={<Conversation />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
