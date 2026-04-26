import { useState } from 'react';
import API from '../services/api';

export default function SpoonacularPage() {
    const [ingredients, setIngredients] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSearched(true);
        try {
            const res = await API.get(`/recipes/external?ingredients=${ingredients}`);
            setResults(res.data);
        } catch (err) {
            alert('Errore nella ricerca!');
        }
        setLoading(false);
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.title}>Cerca Ricette Online</h2>
                <p style={styles.subtitle}>Inserisci gli ingredienti in inglese separati da virgola</p>
            </div>

            <form onSubmit={handleSearch} style={styles.form}>
                <input
                    style={styles.input}
                    placeholder="es. pasta, tomato, egg"
                    value={ingredients}
                    onChange={e => setIngredients(e.target.value)}
                    required
                />
                <button style={styles.button} type="submit">
                    {loading ? 'Ricerca...' : 'Cerca'}
                </button>
            </form>

            {loading && <p style={styles.loading}>Caricamento ricette...</p>}

            {!loading && searched && results.length === 0 && (
                <div style={styles.empty}>Nessuna ricetta trovata. Prova con altri ingredienti!</div>
            )}

            <div style={styles.grid}>
                {results.map(r => (
                    <div key={r.id} style={styles.card}>
                        {r.image && <img src={r.image} alt={r.title} style={styles.image} />}
                        <div style={styles.cardBody}>
                            <h3 style={styles.recipeTitle}>{r.title}</h3>
                            <button
                                style={styles.viewLink}
                                onClick={() => window.open(`https://spoonacular.com/recipes/${r.title.replace(/ /g, '-')}-${r.id}`, '_blank')}>
                                Vedi ricetta completa
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

const styles = {
    container: { padding: '1rem' },
    header: { marginBottom: '1.5rem' },
    title: { color: '#2d6a4f', marginBottom: '0.3rem' },
    subtitle: { color: '#888', fontSize: '14px' },
    form: { display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' },
    input: { flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px' },
    button: { padding: '10px 24px', backgroundColor: '#2d6a4f', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' },
    loading: { textAlign: 'center', color: '#888' },
    empty: { textAlign: 'center', padding: '2rem', backgroundColor: 'white', borderRadius: '8px', color: '#888' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' },
    card: { backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', overflow: 'hidden' },
    image: { width: '100%', height: '150px', objectFit: 'cover' },
    cardBody: { padding: '0.8rem' },
    recipeTitle: { fontSize: '14px', fontWeight: 'bold', color: '#333', marginBottom: '0.5rem' },
    viewLink: { fontSize: '13px', color: '#2d6a4f', backgroundColor: 'transparent', border: 'none', cursor: 'pointer', fontWeight: 'bold', padding: 0 }
};