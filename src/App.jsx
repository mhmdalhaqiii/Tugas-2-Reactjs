import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import komponen shared
import Header from "./components/shared/Header";
import Footer from "./components/shared/Footer";
import Hero from "./components/shared/Hero";
import Album from "./components/shared/Album";
import ProductList from "./components/shared/ProductList";
import Team from "./components/shared/Team";
import Contact from "./components/shared/Contact";

// Import halaman
import Home from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <div className="container py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
