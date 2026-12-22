import { BrowserRouter, Route, Routes } from "react-router-dom";
import GuestLayout from "./components/layouts/GuestLayout";
import AuthenticatedLayout from "./components/layouts/AuthenticatedLayout";
import Conversation from "./pages/Conversation";
import Home from "./pages/Home";
import { AuthProvider } from "./context/AuthContext";
import RequireAuth from "./components/auth/RequireAuth";

function App() {
  return (
    <>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route element={<GuestLayout />}>
              <Route path="/" element={<Home />} />
            </Route>
          <Route
            element={
              <RequireAuth>
                <AuthenticatedLayout />
              </RequireAuth>
            }
          >
              <Route path="/conversation" element={<Conversation />} />
            </Route>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
