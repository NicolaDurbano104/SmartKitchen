import { useAuth } from '../context/AuthContext';

export default function Navbar({ page, setPage }) {
    const { logout } = useAuth();

    const navItems = [
        { id: 'ingredients', label: 'Ingredienti' },
        { id: 'recipes', label: 'Ricette' },
        { id: 'spoonacular', label: 'Cerca Online' },
        { id: 'mealplan', label: 'Meal Plan' },
        { id: 'shopping', label: 'Spesa' },
    ];

    return (
        <nav style={styles.nav}>
            <span style={styles.logo}>Smart Kitchen</span>
            <div style={styles.links}>
                {navItems.map(item => (
                    <button
                        key={item.id}
                        style={{ ...styles.link, ...(page === item.id ? styles.active : {}) }}
                        onClick={() => setPage(item.id)}>
                        {item.label}
                    </button>
                ))}
            </div>
            <button style={styles.logout} onClick={logout}>Esci</button>
        </nav>
    );
}

const styles = {
    nav: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.8rem 1.5rem', backgroundColor: '#2d6a4f', color: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' },
    logo: { fontWeight: 'bold', fontSize: '20px', letterSpacing: '1px' },
    links: { display: 'flex', gap: '0.3rem' },
    link: { padding: '6px 14px', backgroundColor: 'transparent', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' },
    active: { backgroundColor: '#52b788', fontWeight: 'bold' },
    logout: { padding: '6px 14px', backgroundColor: '#e63946', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }
};