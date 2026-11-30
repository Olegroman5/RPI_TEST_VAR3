import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Home from './pages/Home';
import Collection from './pages/Collection';
import Materials from './pages/Materials';
import Journal from './pages/Journal';
import About from './pages/About';
import Support from './pages/Support';

function App() {
    return (
        <div className="app-container">
            <Header />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/collection" element={<Collection />} />
                    <Route path="/materials" element={<Materials />} />
                    <Route path="/journal" element={<Journal />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/support" element={<Support />} />
                </Routes>
            </main>
        </div>
    );
}

export default App;
