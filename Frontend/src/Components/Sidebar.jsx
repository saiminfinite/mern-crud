import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Product from "./Product";
import GetData from "./Mern/GetData";

function Sidebar() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">Products</Link>
        <Link to="/contact">Mern</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Product />} />
        <Route path="/contact" element={<GetData />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Sidebar;
