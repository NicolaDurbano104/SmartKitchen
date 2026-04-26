import { useState, useEffect } from 'react';
import API from '../services/api';

export default function ShoppingPage() {
    const [shoppingList, setShoppingList] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => { fetchShoppingList(); }, []);

    const fetchShoppingList = async () => {
        setLoading(true);
        const res = await API.get('/shopping/list');
        setShoppingList(res.data);
        setLoading(false);
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Lista della Spesa</h2>
            <button style={styles.refreshBtn} onClick={fetchShoppingList}>Aggiorna lista</button>
            {loading ? (
                <p>Caricamento...</p>
            ) : shoppingList.length === 0 ? (
                <div style={styles.empty}>Hai tutto quello che ti serve!</div>
            ) : (
                <div style={styles.list}>
                    {shoppingList.map((item, idx) => (
                        <div key={idx} style={styles.card}>
                            <strong>{item.ingredientName}</strong>
                            <div style={styles.recipes}>Serve per: {item.neededForRecipes.join(', ')}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

const styles = {
    container: { padding: '1rem' },
    title: { color: '#2d6a4f', marginBottom: '1rem' },
    refreshBtn: { padding: '8px 16px', backgroundColor: '#52b788', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', marginBottom: '1rem' },
    empty: { backgroundColor: '#d8f3dc', padding: '1.5rem', borderRadius: '8px', textAlign: 'center', color: '#2d6a4f', fontSize: '18px' },
    list: { display: 'flex', flexDirection: 'column', gap: '0.5rem' },
    card: { padding: '1rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
    recipes: { color: '#888', fontSize: '13px', marginTop: '4px' }
};