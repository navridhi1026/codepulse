import { useState, useEffect } from 'react';
import api from '../api/api';
import { Link } from 'react-router-dom';
import { Code, Terminal, ChevronRight } from 'lucide-react';

const Problems = () => {
    const [problems, setProblems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/problems')
            .then(res => setProblems(res.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    const getDifficultyColor = (diff) => {
        switch (diff) {
            case 'Easy': return '#10b981';
            case 'Medium': return '#f59e0b';
            case 'Hard': return '#ef4444';
            default: return '#64748b';
        }
    };

    return (
        <div>
            <div style={{ marginBottom: '40px' }}>
                <h1 style={{ fontSize: '2.5rem' }}>Challenge Arena</h1>
                <p style={{ color: '#64748b' }}>Hone your algorithm skills with our curated problems</p>
            </div>

            <div className="glass-card" style={{ padding: '0' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--glass-border)' }}>
                            <th style={{ padding: '20px' }}>Title</th>
                            <th style={{ padding: '20px' }}>Difficulty</th>
                            <th style={{ padding: '20px' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {problems.map((prob, index) => (
                            <tr key={prob.id} style={{ borderBottom: index === problems.length - 1 ? 'none' : '1px solid var(--glass-border)', transition: 'background 0.3s' }} className="table-row-hover">
                                <td style={{ padding: '20px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '8px', borderRadius: '8px' }}>
                                            <Terminal size={18} color="#6366f1" />
                                        </div>
                                        <span style={{ fontSize: '1.1rem', fontWeight: 500 }}>{prob.title}</span>
                                    </div>
                                </td>
                                <td style={{ padding: '20px' }}>
                                    <span style={{ color: getDifficultyColor(prob.difficulty), fontWeight: 600 }}>{prob.difficulty}</span>
                                </td>
                                <td style={{ padding: '20px' }}>
                                    <Link to={`/problems/${prob.id}`} className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                                        Solve <ChevronRight size={16} />
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {problems.length === 0 && !loading && (
                    <div style={{ textAlign: 'center', padding: '60px' }}>
                        <Code size={40} style={{ color: '#64748b', marginBottom: '15px' }} />
                        <p style={{ color: '#64748b' }}>No problems added yet. Stay tuned!</p>
                    </div>
                )}
            </div>

            <style>{`
                .table-row-hover:hover {
                    background: rgba(255, 255, 255, 0.02);
                }
            `}</style>
        </div>
    );
};

export default Problems;
