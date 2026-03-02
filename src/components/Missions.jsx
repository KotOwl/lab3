import React, { useState } from 'react';
import { Filter, Crosshair, Users, Microscope } from 'lucide-react';

const initialMissions = [
    { id: 1, title: 'Alpha Centauri Survey', type: 'research', difficulty: 'medium', target: 'Proxima b', reward: 5000, description: 'Conduct a comprehensive geological survey of the planetary surface.' },
    { id: 2, title: 'Distress Signal: Sector 7G', type: 'rescue', difficulty: 'hard', target: 'Asteroid Belt', reward: 12000, description: 'Respond to an automated distress beacon from a civilian mining vessel. Time critical.' },
    { id: 3, title: 'Titan Base Expansion', type: 'colonization', difficulty: 'easy', target: 'Titan', reward: 3500, description: 'Transport agricultural supplies and terraforming equipment to Outpost Delta.' },
    { id: 4, title: 'Nebula Gas Extraction', type: 'research', difficulty: 'hard', target: 'Orion Nebula', reward: 25000, description: 'Navigate dense particle fields to extract rare plasma isotopes.' },
    { id: 5, title: 'Evacuate Outpost 19', type: 'rescue', difficulty: 'medium', target: 'Mars Polar Cap', reward: 8000, description: 'Evacuate scientific personnel due to encroaching solar storm.' },
    { id: 6, title: 'Genesis Project Seed', type: 'colonization', difficulty: 'medium', target: 'Kepler-186f', reward: 15000, description: 'Deliver the first autonomous biosphere generator to the new colony.' }
];

const getTypeIcon = (type) => {
    switch (type) {
        case 'research': return <Microscope size={16} />;
        case 'rescue': return <Crosshair size={16} />;
        case 'colonization': return <Users size={16} />;
        default: return null;
    }
};

const Missions = () => {
    const [missions] = useState(initialMissions);
    const [filterType, setFilterType] = useState('all');
    const [filterDifficulty, setFilterDifficulty] = useState('all');

    const handleAccept = (mission) => {
        const saved = localStorage.getItem('acceptedMissions');
        let accepted = [];
        if (saved) {
            accepted = JSON.parse(saved);
        }
        if (!accepted.find(m => m.id === mission.id)) {
            accepted.push(mission);
            localStorage.setItem('acceptedMissions', JSON.stringify(accepted));
            alert(`Mission Accepted: ${mission.title}`);
        } else {
            alert(`Mission already accepted!`);
        }
    };

    const filteredMissions = missions.filter(m => {
        const matchType = filterType === 'all' || m.type === filterType;
        const matchDiff = filterDifficulty === 'all' || m.difficulty === filterDifficulty;
        return matchType && matchDiff;
    });

    return (
        <div className="animate-in fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <h1>Available Expeditions</h1>

                <div className="filter-group" style={{ marginBottom: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                        <Filter size={18} />
                        <span>Filters:</span>
                    </div>

                    <select
                        className="select-input"
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                    >
                        <option value="all">Any Type</option>
                        <option value="research">Research</option>
                        <option value="rescue">Rescue</option>
                        <option value="colonization">Colonization</option>
                    </select>

                    <select
                        className="select-input"
                        value={filterDifficulty}
                        onChange={(e) => setFilterDifficulty(e.target.value)}
                    >
                        <option value="all">Any Difficulty</option>
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                    </select>
                </div>
            </div>

            <div className="grid-3">
                {filteredMissions.length > 0 ? (
                    filteredMissions.map(mission => (
                        <div key={mission.id} className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <span className={`badge badge-${mission.type}`} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    {getTypeIcon(mission.type)}
                                    {mission.type}
                                </span>
                                <span className={`badge badge-${mission.difficulty}`}>
                                    {mission.difficulty}
                                </span>
                            </div>

                            <h3 style={{ marginBottom: '0.5rem', color: 'white' }}>{mission.title}</h3>
                            <p style={{ color: 'var(--primary)', marginBottom: '1rem', fontSize: '0.9rem', fontWeight: 600 }}>Target: {mission.target}</p>

                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', flex: 1, lineHeight: 1.6 }}>
                                {mission.description}
                            </p>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                                <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>+{mission.reward} CR</span>
                                <button className="btn" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }} onClick={() => handleAccept(mission)}>Accept</button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="glass-panel" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 2rem' }}>
                        <h3 style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>No missions found matching criteria.</h3>
                        <button className="btn btn-secondary" onClick={() => { setFilterType('all'); setFilterDifficulty('all'); }}>Clear Filters</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Missions;
