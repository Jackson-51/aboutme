import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Home from "./homepage";
import About from "./about";
import Portfolio from "./portfolio";
import Service from "./service";
import Contact from "./contact";

import "./portfolio.css";

const App = () => {
  return (
    <Router>
      <div className="app">
        <Portfolio />
        <Routes>
          {/* Redirect "/" to "/home" */}
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Service />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
