import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';

export default function LoginPage() {
    const { login } = useAuth();
    const [isRegister, setIsRegister] = useState(false);
    const [form, setForm] = useState({ username: '', email: '', password: '' });
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            if (isRegister) {
                await API.post('/auth/register', form);
                alert('Registrazione completata! Ora fai il login.');
                setIsRegister(false);
            } else {
                const res = await API.post('/auth/login', form);
                login(res.data.token);
            }
        } catch (err) {
            setError('Credenziali non valide o email gia registrata.');
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.logoBox}>
                    <h1 style={styles.logo}>Smart Kitchen</h1>
                    <p style={styles.tagline}>Il tuo assistente in cucina</p>
                </div>
                <h2 style={styles.subtitle}>{isRegister ? 'Crea un account' : 'Bentornato!'}</h2>
                {error && <div style={styles.error}>{error}</div>}
                <form onSubmit={handleSubmit}>
                    {isRegister && (
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Username</label>
                            <input style={styles.input} placeholder="Il tuo nome" value={form.username}
                                onChange={e => setForm({ ...form, username: e.target.value })} />
                        </div>
                    )}
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Email</label>
                        <input style={styles.input} placeholder="email@esempio.it" type="email" value={form.email}
                            onChange={e => setForm({ ...form, email: e.target.value })} />
                    </div>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Password</label>
                        <input style={styles.input} placeholder="Password" type="password" value={form.password}
                            onChange={e => setForm({ ...form, password: e.target.value })} />
                    </div>
                    <button style={styles.button} type="submit">
                        {isRegister ? 'Registrati' : 'Accedi'}
                    </button>
                </form>
                <p style={styles.toggle}>
                    {isRegister ? 'Hai gia un account?' : 'Non hai un account?'}
                    <span style={styles.link} onClick={() => setIsRegister(!isRegister)}>
                        {isRegister ? ' Accedi' : ' Registrati'}
                    </span>
                </p>
            </div>
        </div>
    );
}

const styles = {
    container: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f0f4f8' },
    card: { backgroundColor: 'white', padding: '2.5rem', borderRadius: '16px', boxShadow: '0 4px 24px rgba(0,0,0,0.12)', width: '380px' },
    logoBox: { textAlign: 'center', marginBottom: '1.5rem', padding: '1rem', backgroundColor: '#d8f3dc', borderRadius: '12px' },
    logo: { color: '#2d6a4f', margin: 0, fontSize: '24px' },
    tagline: { color: '#52b788', margin: '4px 0 0 0', fontSize: '13px' },
    subtitle: { color: '#333', marginBottom: '1.5rem', textAlign: 'center' },
    inputGroup: { marginBottom: '1rem' },
    label: { display: 'block', marginBottom: '4px', fontSize: '13px', color: '#555', fontWeight: 'bold' },
    input: { width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', boxSizing: 'border-box' },
    button: { width: '100%', padding: '12px', backgroundColor: '#2d6a4f', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer', marginTop: '0.5rem', fontWeight: 'bold' },
    error: { backgroundColor: '#ffe0e0', color: '#c0392b', padding: '10px', borderRadius: '8px', marginBottom: '1rem', fontSize: '14px', textAlign: 'center' },
    toggle: { textAlign: 'center', marginTop: '1.5rem', color: '#555', fontSize: '14px' },
    link: { color: '#2d6a4f', cursor: 'pointer', fontWeight: 'bold' }
};