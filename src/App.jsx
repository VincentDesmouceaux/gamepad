import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { useState } from "react";
import Cookies from "js-cookie";

import Header from "./components/Header";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Gamedetails from "./pages/Gamedetails";
import Mygames from "./pages/Mygames";

function App() {
  const [search, setSearch] = useState("");
  const [token, setToken] = useState(Cookies.get("token") || null);
  const handleToken = (token) => {
    if (token) {
      setToken(token);
      Cookies.set("token", token, { expires: 7, secure: window.location.protocol === "https:", sameSite: "strict" });
    } else {
      const previousToken = Cookies.get("token");
      if (previousToken) {
        fetch(`${import.meta.env.VITE_API_URL || "https://gamepad-backend-dmdy.onrender.com"}/user/logout`, {
          method: "POST", headers: { Authorization: `Bearer ${previousToken}` }
        }).catch(() => {});
      }
      setToken(null);
      Cookies.remove("token");
    }
  };

  return (
    <Router>
      <Header
        token={token}
        handleToken={handleToken}
        search={search}
        setSearch={setSearch}
      />
      <Routes>
        <Route path="/" element={<Home search={search} />} />
        <Route path="/login" element={<Login handleToken={handleToken} />} />
        <Route path="/signup" element={<SignUp handleToken={handleToken} />} />
        <Route path="/gamedetails/:id" element={<Gamedetails token={token} />} />
        <Route path="/mygames" element={<Mygames token={token} />} />
      </Routes>
    </Router>
  );
}

export default App;
