import React, { useState, useEffect } from 'react';
import { ShieldAlert, Crosshair, Users, Microscope } from 'lucide-react';

const getTypeIcon = (type) => {
    switch (type) {
        case 'research': return <Microscope size={16} />;
        case 'rescue': return <Crosshair size={16} />;
        case 'colonization': return <Users size={16} />;
        default: return null;
    }
};

const AcceptedMissions = () => {
    const [acceptedMissions, setAcceptedMissions] = useState([]);

    useEffect(() => {
        const saved = localStorage.getItem('acceptedMissions');
        if (saved) {
            setAcceptedMissions(JSON.parse(saved));
        }
    }, []);

    const handleAbandon = (missionId) => {
        const updatedMissions = acceptedMissions.filter(m => m.id !== missionId);
        setAcceptedMissions(updatedMissions);
        localStorage.setItem('acceptedMissions', JSON.stringify(updatedMissions));
    };

    return (
        <div className="animate-in fade-in">
            <h1 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <ShieldAlert color="var(--primary)" />
                Active Assignments
            </h1>

            <div className="grid-3">
                {acceptedMissions.length > 0 ? (
                    acceptedMissions.map(mission => (
                        <div key={mission.id} className="glass-panel" style={{ display: 'flex', flexDirection: 'column', border: '1px solid var(--primary)' }}>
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
                                <button
                                    className="btn btn-secondary"
                                    style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', color: 'var(--danger)', borderColor: 'var(--danger)' }}
                                    onClick={() => handleAbandon(mission.id)}
                                >
                                    Abandon
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="glass-panel" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 2rem' }}>
                        <h3 style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>No active assignments.</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Head to the Expeditions board to accept new missions.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AcceptedMissions;
