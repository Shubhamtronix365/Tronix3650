import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Tronix365Home from './pages/Tronix365Home';
import Home from './pages/Home';
import Apply from './pages/Apply';
import StoreRedirect from './pages/StoreRedirect';
import Success from './pages/Success';
import Failure from './pages/Failure';
import RouteTracker from './components/RouteTracker';
import { Agentation } from "agentation";

function App() {
    return (
        <Router>
            <RouteTracker />
            <Routes>
                <Route path="/" element={<Tronix365Home />} />
                <Route path="/internship" element={<Home />} />
                <Route path="/intership" element={<Navigate to="/internship" replace />} />
                <Route path="/apply" element={<Apply />} />
                <Route path="/ecoomerse" element={<StoreRedirect />} />
                <Route path="/success" element={<Success />} />
                <Route path="/failure" element={<Failure />} />
            </Routes>
            {import.meta.env.DEV && <Agentation endpoint="http://localhost:4747" />}
        </Router>
    );
}

export default App;
