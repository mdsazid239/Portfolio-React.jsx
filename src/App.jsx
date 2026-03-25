import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./pages/home";
import About from "./pages/about";
import Card from "./components/card";
import Contact from "./pages/contact";
import Login from "./pages/login";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Default route */}
        <Route path="/" element={<Home />} />

        {/* Main routes */}
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/card" element={<Card />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* 404 fallback */}
        <Route
          path="*"
          element={
            <div className="text-center mt-20 text-2xl text-red-600">
              404 - Page Not Found
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;