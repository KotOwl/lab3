import React from 'react';
import { Calendar, CheckCircle, Clock } from 'lucide-react';

const completedMissions = [
    { id: 101, title: 'Lunar Base Alpha Resupply', date: '2084-05-12', duration: '14 Days', status: 'Success', notes: 'All supplies delivered successfully. Encountered minor micro-meteoroid shower upon entry.' },
    { id: 102, title: 'Mars Orbital Scan', date: '2084-08-03', duration: '45 Days', status: 'Success', notes: 'Topographical mapping of northern hemisphere complete. Data transmitted to central command.' },
    { id: 103, title: 'Venus Probe Recovery', date: '2084-11-20', duration: '60 Days', status: 'Partial', notes: 'Probe successfully retrieved, but data banks suffered 15% corruption due to atmospheric pressure.' },
];

const TravelLog = () => {
    return (
        <div className="animate-in fade-in">
            <h1 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Calendar color="var(--primary)" />
                Expedition Logbook
            </h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {completedMissions.map((log) => (
                    <div key={log.id} className="glass-panel" style={{ position: 'relative', paddingLeft: '2.5rem' }}>

                        {/* Timeline element */}
                        <div style={{ position: 'absolute', left: '1.2rem', top: '1.5rem', bottom: '-1.5rem', width: '2px', background: 'var(--border-light)', zIndex: 1 }}></div>
                        <div style={{ position: 'absolute', left: '0.9rem', top: '1.5rem', width: '12px', height: '12px', borderRadius: '50%', background: log.status === 'Success' ? 'var(--success)' : 'var(--warning)', zIndex: 2, boxShadow: '0 0 10px rgba(0,255,136,0.5)' }}></div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                            <div>
                                <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>{log.title}</h3>
                                <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={14} /> {log.date}</span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> {log.duration}</span>
                                </div>
                            </div>
                            <div>
                                <span className={`badge`} style={{
                                    background: log.status === 'Success' ? 'rgba(0,255,136,0.1)' : 'rgba(255,184,0,0.1)',
                                    color: log.status === 'Success' ? 'var(--success)' : 'var(--warning)',
                                    border: `1px solid ${log.status === 'Success' ? 'var(--success)' : 'var(--warning)'}`
                                }}>
                                    <CheckCircle size={12} style={{ display: 'inline-block', marginRight: '4px', verticalAlign: 'middle' }} />
                                    {log.status}
                                </span>
                            </div>
                        </div>

                        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '8px', fontSize: '0.95rem', lineHeight: 1.5 }}>
                            <strong style={{ color: 'var(--text-muted)' }}>Captain's Notes:</strong> {log.notes}
                        </div>
                    </div>
                ))}

                {/* End of timeline marker */}
                <div style={{ position: 'relative', height: '1rem' }}></div>
            </div>
        </div>
    );
};

export default TravelLog;
