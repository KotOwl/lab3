import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Ship from './components/Ship';
import Missions from './components/Missions';
import CustomMissions from './components/AcceptedMissions';
import TravelLog from './components/TravelLog';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="page-container">
        <Routes>
          <Route path="/" element={<Ship />} />
          <Route path="/missions" element={<Missions />} />
          <Route path="/active" element={<CustomMissions />} />
          <Route path="/log" element={<TravelLog />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
