import { Link } from "react-router-dom";
import "./portfolio.css";
import { useState } from "react";

const Portfolio = () => {
  const [bool, setBool] = useState(false);
  const sortClick = () => {
    setBool(!bool);
  }
  return (
    <nav className="portfolio-nav">
      <h2>THECODER</h2>
      <div className="links">
        <i className="fa-solid fa-bars" onClick={sortClick}></i>
        <div className="link-container" 
                        style={{right : `${bool? "2em" : " "}`, opacity: `${bool ? '1': ' '}`}}>
          <Link to="/home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/service">My Service</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  );
};

export default Portfolio;
