import { useState, useEffect } from 'react';
import API from '../services/api';

export default function RecipesPage() {
    const [recipes, setRecipes] = useState([]);
    const [available, setAvailable] = useState([]);
    const [form, setForm] = useState({ title: '', instructions: '', recipeIngredients: [] });
    const [newIngredient, setNewIngredient] = useState({ ingredientName: '', quantityNeeded: '', unit: '' });
    const [missing, setMissing] = useState({});
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetchRecipes();
        fetchAvailable();
    }, []);

    const fetchRecipes = async () => {
        const res = await API.get('/recipes');
        setRecipes(res.data);
    };

    const fetchAvailable = async () => {
        const res = await API.get('/recipes/available');
        setAvailable(res.data.map(r => r.id));
    };

    const fetchMissing = async (id) => {
        const res = await API.get('/recipes/' + id + '/missing');
        setMissing(prev => ({ ...prev, [id]: res.data }));
    };

    const addIngredientToForm = () => {
        if (!newIngredient.ingredientName) return;
        setForm(prev => ({ ...prev, recipeIngredients: [...prev.recipeIngredients, newIngredient] }));
        setNewIngredient({ ingredientName: '', quantityNeeded: '', unit: '' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                await API.put('/recipes/' + editId, form);
                setEditId(null);
            } else {
                await API.post('/recipes', form);
            }
            setForm({ title: '', instructions: '', recipeIngredients: [] });
            fetchRecipes();
            fetchAvailable();
        } catch (err) {
            alert('Errore nel salvataggio!');
        }
    };

    const handleEdit = (recipe) => {
        setEditId(recipe.id);
        setForm({ title: recipe.title, instructions: recipe.instructions, recipeIngredients: recipe.recipeIngredients });
    };

    const handleDelete = async (id) => {
        if (!confirm('Eliminare questa ricetta?')) return;
        await API.delete('/recipes/' + id);
        fetchRecipes();
        fetchAvailable();
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Le mie Ricette</h2>

            <form onSubmit={handleSubmit} style={styles.form}>
                <input style={styles.input} placeholder="Titolo ricetta" value={form.title}
                    onChange={e => setForm({ ...form, title: e.target.value })} required />
                <textarea style={styles.textarea} placeholder="Istruzioni" value={form.instructions}
                    onChange={e => setForm({ ...form, instructions: e.target.value })} required />

                <div style={styles.ingredientRow}>
                    <input style={styles.inputSmall} placeholder="Ingrediente" value={newIngredient.ingredientName}
                        onChange={e => setNewIngredient({ ...newIngredient, ingredientName: e.target.value })} />
                    <input style={styles.inputSmall} placeholder="Quantita" type="number" value={newIngredient.quantityNeeded}
                        onChange={e => setNewIngredient({ ...newIngredient, quantityNeeded: e.target.value })} />
                    <input style={styles.inputSmall} placeholder="Unita" value={newIngredient.unit}
                        onChange={e => setNewIngredient({ ...newIngredient, unit: e.target.value })} />
                    <button type="button" style={styles.addBtn} onClick={addIngredientToForm}>Aggiungi</button>
                </div>

                {form.recipeIngredients.length > 0 && (
                    <div style={styles.tagList}>
                        {form.recipeIngredients.map((ri, idx) => (
                            <span key={idx} style={styles.tag}>
                                {ri.ingredientName} {ri.quantityNeeded} {ri.unit}
                                <span style={styles.removeTag}
                                    onClick={() => setForm(prev => ({ ...prev, recipeIngredients: prev.recipeIngredients.filter((_, i) => i !== idx) }))}>
                                    X
                                </span>
                            </span>
                        ))}
                    </div>
                )}

                <div style={styles.formActions}>
                    <button style={styles.button} type="submit">{editId ? 'Aggiorna' : 'Aggiungi Ricetta'}</button>
                    {editId && <button style={styles.cancelButton} type="button" onClick={() => { setEditId(null); setForm({ title: '', instructions: '', recipeIngredients: [] }); }}>Annulla</button>}
                </div>
            </form>

            <div style={styles.list}>
                {recipes.map(r => (
                    <div key={r.id} style={styles.card}>
                        <div style={styles.cardHeader}>
                            <strong style={styles.recipeTitle}>{r.title}</strong>
                            {available.includes(r.id) && <span style={styles.badge}>Puoi farlo!</span>}
                        </div>
                        <p style={styles.instructions}>{r.instructions}</p>
                        <div style={styles.tagList}>
                            {r.recipeIngredients.map((ri, idx) => (
                                <span key={idx} style={styles.tag}>{ri.ingredientName} {ri.quantityNeeded}{ri.unit}</span>
                            ))}
                        </div>
                        {missing[r.id] && (
                            <div style={styles.missing}>
                                {missing[r.id].length === 0 ? 'Hai tutto! Puoi cucinare!' : 'Mancano: ' + missing[r.id].map(m => m.ingredientName).join(', ')}
                            </div>
                        )}
                        <div style={styles.cardActions}>
                            <button style={styles.editBtn} onClick={() => handleEdit(r)}>Modifica</button>
                            <button style={styles.missingBtn} onClick={() => fetchMissing(r.id)}>Ingredienti mancanti</button>
                            <button style={styles.deleteBtn} onClick={() => handleDelete(r.id)}>Elimina</button>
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
    form: { display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem', backgroundColor: 'white', padding: '1rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
    input: { padding: '8px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px' },
    textarea: { padding: '8px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', minHeight: '80px' },
    ingredientRow: { display: 'flex', gap: '0.5rem' },
    inputSmall: { padding: '8px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', flex: 1 },
    addBtn: { padding: '8px 12px', backgroundColor: '#52b788', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' },
    tagList: { display: 'flex', flexWrap: 'wrap', gap: '0.5rem' },
    tag: { backgroundColor: '#f0f4f8', padding: '4px 8px', borderRadius: '12px', fontSize: '12px' },
    removeTag: { cursor: 'pointer', marginLeft: '6px', color: '#e63946', fontWeight: 'bold' },
    formActions: { display: 'flex', gap: '0.5rem' },
    button: { padding: '8px 16px', backgroundColor: '#2d6a4f', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' },
    cancelButton: { padding: '8px 16px', backgroundColor: '#999', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' },
    list: { display: 'flex', flexDirection: 'column', gap: '1rem' },
    card: { padding: '1rem', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
    cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' },
    recipeTitle: { fontSize: '16px', color: '#333' },
    badge: { backgroundColor: '#d8f3dc', color: '#2d6a4f', padding: '4px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' },
    instructions: { color: '#666', fontSize: '14px', marginBottom: '0.5rem' },
    missing: { backgroundColor: '#fff3cd', padding: '8px', borderRadius: '8px', fontSize: '14px', margin: '0.5rem 0' },
    cardActions: { display: 'flex', gap: '0.5rem', marginTop: '0.5rem' },
    editBtn: { padding: '6px 12px', backgroundColor: '#52b788', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '12px' },
    missingBtn: { padding: '6px 12px', backgroundColor: '#f4a261', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '12px' },
    deleteBtn: { padding: '6px 12px', backgroundColor: '#e63946', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '12px' }
};