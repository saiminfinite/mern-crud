import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Components/Home";
import Product from "./Components/Product";
import GetData from "./Components/Mern/GetData";

function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen bg-gray-100">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-900 text-white shadow-lg">
          <div className="p-6 border-b border-gray-700">
            <h1 className="text-2xl font-bold">Saim DashBoard</h1>
          </div>

          <nav className="flex flex-col p-4 gap-3">
            <Link
              to="/"
              className="px-4 py-3 rounded-lg hover:bg-blue-600 transition duration-300"
            >
              🏠 Home
            </Link>

            <Link
              to="/about"
              className="px-4 py-3 rounded-lg hover:bg-blue-600 transition duration-300"
            >
              📦 Products
            </Link>

            <Link
              to="/contact"
              className="px-4 py-3 rounded-lg hover:bg-blue-600 transition duration-300"
            >
              👨‍💻 MERN Data
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<Product />} />
            <Route path="/contact" element={<GetData />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;