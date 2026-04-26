import { useState, useEffect } from 'react';
import API from '../services/api';

export default function MealPlanPage() {
    const [plans, setPlans] = useState([]);
    const [recipes, setRecipes] = useState([]);
    const [form, setForm] = useState({ plannedDate: '', mealType: 'Pranzo', recipeId: '' });
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetchPlans();
        fetchRecipes();
    }, []);

    const fetchPlans = async () => {
        const res = await API.get('/mealplan');
        setPlans(res.data);
    };

    const fetchRecipes = async () => {
        const res = await API.get('/recipes');
        setRecipes(res.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                await API.put('/mealplan/' + editId, form);
                setEditId(null);
            } else {
                await API.post('/mealplan', form);
            }
            setForm({ plannedDate: '', mealType: 'Pranzo', recipeId: '' });
            fetchPlans();
        } catch (err) {
            alert('Errore nel salvataggio!');
        }
    };

    const handleEdit = (plan) => {
        setEditId(plan.id);
        setForm({ plannedDate: plan.plannedDate.split('T')[0], mealType: plan.mealType, recipeId: plan.recipeId });
    };

    const handleDelete = async (id) => {
        if (!confirm('Eliminare questo pasto?')) return;
        await API.delete('/mealplan/' + id);
        fetchPlans();
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Pianificazione Pasti</h2>

            <form onSubmit={handleSubmit} style={styles.form}>
                <input style={styles.input} type="date" value={form.plannedDate}
                    onChange={e => setForm({ ...form, plannedDate: e.target.value })} required />
                <select style={styles.input} value={form.mealType}
                    onChange={e => setForm({ ...form, mealType: e.target.value })}>
                    <option>Colazione</option>
                    <option>Pranzo</option>
                    <option>Cena</option>
                    <option>Spuntino</option>
                </select>
                <select style={styles.input} value={form.recipeId}
                    onChange={e => setForm({ ...form, recipeId: e.target.value })} required>
                    <option value="">Seleziona ricetta</option>
                    {recipes.map(r => (
                        <option key={r.id} value={r.id}>{r.title}</option>
                    ))}
                </select>
                <button style={styles.button} type="submit">{editId ? 'Aggiorna' : 'Aggiungi'}</button>
                {editId && <button style={styles.cancelButton} type="button" onClick={() => { setEditId(null); setForm({ plannedDate: '', mealType: 'Pranzo', recipeId: '' }); }}>Annulla</button>}
            </form>

            <div style={styles.list}>
                {plans.map(p => (
                    <div key={p.id} style={styles.card}>
                        <div>
                            <strong>{p.mealType}</strong> - {p.plannedDate?.split('T')[0]}
                            <p style={styles.recipe}>{p.recipeTitle}</p>
                        </div>
                        <div style={styles.actions}>
                            <button style={styles.editBtn} onClick={() => handleEdit(p)}>Modifica</button>
                            <button style={styles.deleteBtn} onClick={() => handleDelete(p.id)}>Elimina</button>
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
    form: { display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem', backgroundColor: 'white', padding: '1rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
    input: { padding: '8px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px' },
    button: { padding: '8px 16px', backgroundColor: '#2d6a4f', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' },
    cancelButton: { padding: '8px 16px', backgroundColor: '#999', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' },
    list: { display: 'flex', flexDirection: 'column', gap: '0.5rem' },
    card: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
    recipe: { color: '#666', fontSize: '14px', margin: '4px 0 0 0' },
    actions: { display: 'flex', gap: '0.5rem' },
    editBtn: { padding: '4px 10px', backgroundColor: '#52b788', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
    deleteBtn: { padding: '4px 10px', backgroundColor: '#e63946', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }
};