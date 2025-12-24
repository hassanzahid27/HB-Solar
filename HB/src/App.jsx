import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Components for pages
import Home from "./pages/Home";
import Product from "./pages/Product";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import Navbar from "./components/Header";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
