// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Twitch from "./pages/Twitch"; // Später aktivieren
import Artworks from "./pages/Artworks"; // Später aktivieren
import About from "./pages/About"; // Später aktivieren
import Social from "./pages/Social";
import Credits from "./pages/Credits";
// Diese Struktur hält App.jsx sauber und übersichtlich.
function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Weitere Routen fügst du hier hinzu */}
          <Route path="/twitch" element={<Twitch />} />
          <Route path="/artworks" element={<Artworks />} />
          <Route path="/about" element={<About />} />
          <Route path="/social" element={<Social />} />
          <Route path="/credit" element={<Credits />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
