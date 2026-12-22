import { BrowserRouter, Route, Routes } from "react-router-dom";
import GuestLayout from "./components/layouts/GuestLayout";
import AuthenticatedLayout from "./components/layouts/AuthenticatedLayout";
import Conversation from "./pages/Conversation";
import Home from "./pages/Home";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route element={<GuestLayout />}>
              <Route path="/" element={<Home />} />
            </Route>
            <Route element={<AuthenticatedLayout />}>
              <Route path="/conversation" element={<Conversation />} />
            </Route>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
