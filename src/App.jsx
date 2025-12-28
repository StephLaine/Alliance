import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// Layouts
import Header from './components/Header';
import Footer from './components/Footer';

// Pages - Placeholder imports until created
import Home from './pages/Home';
import About from './pages/About';
import Formations from './pages/Formations';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <main style={{ minHeight: '80vh' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/formations" element={<Formations />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
