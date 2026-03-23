import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User as UserIcon, Code } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <Link to="/" className="logo" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Code size={28} color="#6366f1" />
                    CodePulse
                </Link>

                <div className="nav-links">
                    <NavLink to="/problems" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Problems</NavLink>
                    {user && <NavLink to="/submissions" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>History</NavLink>}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    {user ? (
                        <>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6366f1', background: 'rgba(99, 102, 241, 0.1)', padding: '5px 12px', borderRadius: '20px' }}>
                                <UserIcon size={16} />
                                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{user.name}</span>
                            </div>
                            <button onClick={handleLogout} className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <LogOut size={16} /> Logout
                            </button>
                        </>
                    ) : (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <NavLink to="/login" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Login</NavLink>
                            <Link to="/register" className="btn-primary" style={{ padding: '8px 24px' }}>Register</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
