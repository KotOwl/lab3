import React from 'react';
import { NavLink } from 'react-router-dom';
import { Rocket, Map, BookOpen, ShieldAlert } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="navbar">
            <NavLink to="/" className="nav-brand">
                <Rocket size={28} color="var(--primary)" />
                <span>AeroX</span>
            </NavLink>
            <div className="nav-links">
                <NavLink
                    to="/"
                    className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                    Ship Status
                </NavLink>
                <NavLink
                    to="/missions"
                    className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Map size={18} />
                        Expeditions
                    </div>
                </NavLink>
                <NavLink
                    to="/active"
                    className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <ShieldAlert size={18} />
                        Active
                    </div>
                </NavLink>
                <NavLink
                    to="/log"
                    className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <BookOpen size={18} />
                        Travel Log
                    </div>
                </NavLink>
            </div>
        </nav>
    );
};

export default Navbar;
