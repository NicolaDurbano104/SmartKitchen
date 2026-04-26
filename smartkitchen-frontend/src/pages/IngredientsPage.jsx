import { useState, useEffect } from 'react';
import API from '../services/api';

export default function IngredientsPage() {
    const [ingredients, setIngredients] = useState([]);
    const [form, setForm] = useState({ name: '', quantity: '', unit: '', expiryDate: '' });
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetchIngredients();
    }, []);

    const fetchIngredients = async () => {
        const res = await API.get('/ingredients');
        setIngredients(res.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                await API.put('/ingredients/' + editId, form);
                setEditId(null);
            } else {
                await API.post('/ingredients', form);
            }
            setForm({ name: '', quantity: '', unit: '', expiryDate: '' });
            fetchIngredients();
        } catch (err) {
            alert('Errore nel salvataggio!');
        }
    };

    const handleEdit = (i) => {
        setEditId(i.id);
        setForm({
            name: i.name,
            quantity: i.quantity,
            unit: i.unit,
            expiryDate: i.expiryDate ? i.expiryDate.split('T')[0] : ''
        });
    };

    const handleDelete = async (id) => {
        if (!confirm('Eliminare questo ingrediente?')) return;
        await API.delete('/ingredients/' + id);
        fetchIngredients();
    };

    const resetForm = () => {
        setEditId(null);
        setForm({ name: '', quantity: '', unit: '', expiryDate: '' });
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>I miei Ingredienti</h2>

            <form onSubmit={handleSubmit} style={styles.form}>
                <input
                    style={styles.input}
                    placeholder="Nome"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    required
                />
                <input
                    style={styles.input}
                    placeholder="Quantita"
                    type="number"
                    value={form.quantity}
                    onChange={e => setForm({ ...form, quantity: e.target.value })}
                    required
                />
                <input
                    style={styles.input}
                    placeholder="Unita (g, ml, pz)"
                    value={form.unit}
                    onChange={e => setForm({ ...form, unit: e.target.value })}
                    required
                />
                <input
                    style={styles.input}
                    type="date"
                    value={form.expiryDate}
                    onChange={e => setForm({ ...form, expiryDate: e.target.value })}
                />
                <button style={styles.button} type="submit">
                    {editId ? 'Aggiorna' : 'Aggiungi'}
                </button>
                {editId && (
                    <button style={styles.cancelButton} type="button" onClick={resetForm}>
                        Annulla
                    </button>
                )}
            </form>

            <div style={styles.list}>
                {ingredients.map(i => (
                    <div key={i.id} style={styles.card}>
                        <div>
                            <strong>{i.name}</strong> - {i.quantity} {i.unit}
                            {i.expiryDate && (
                                <span style={styles.expiry}>
                                    Scadenza: {i.expiryDate.split('T')[0]}
                                </span>
                            )}
                        </div>
                        <div style={styles.actions}>
                            <button style={styles.editBtn} onClick={() => handleEdit(i)}>
                                Modifica
                            </button>
                            <button style={styles.deleteBtn} onClick={() => handleDelete(i.id)}>
                                Elimina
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
    title: { color: '#2d6a4f', marginBottom: '1rem' },
    form: {
        display: 'flex',
        gap: '0.5rem',
        flexWrap: 'wrap',
        marginBottom: '1.5rem',
        backgroundColor: 'white',
        padding: '1rem',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
    },
    input: { padding: '8px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px' },
    button: { padding: '8px 16px', backgroundColor: '#2d6a4f', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' },
    cancelButton: { padding: '8px 16px', backgroundColor: '#999', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' },
    list: { display: 'flex', flexDirection: 'column', gap: '0.5rem' },
    card: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
    },
    expiry: { color: '#888', fontSize: '12px', marginLeft: '8px' },
    actions: { display: 'flex', gap: '0.5rem' },
    editBtn: { padding: '4px 10px', backgroundColor: '#52b788', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
    deleteBtn: { padding: '4px 10px', backgroundColor: '#e63946', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }
};