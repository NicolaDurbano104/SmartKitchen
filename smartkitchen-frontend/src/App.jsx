import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import IngredientsPage from './pages/IngredientsPage';
import RecipesPage from './pages/RecipesPage';
import MealPlanPage from './pages/MealPlanPage';
import ShoppingPage from './pages/ShoppingPage';
import SpoonacularPage from './pages/SpoonacularPage';
import Navbar from './components/Navbar';

function AppContent() {
    const { token } = useAuth();
    const [page, setPage] = useState('ingredients');

    if (!token) return <LoginPage />;

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#f0f4f8' }}>
            <Navbar page={page} setPage={setPage} />
            <div style={{ padding: '1.5rem', maxWidth: '960px', margin: '0 auto' }}>
                {page === 'ingredients' && <IngredientsPage />}
                {page === 'recipes' && <RecipesPage />}
                {page === 'mealplan' && <MealPlanPage />}
                {page === 'shopping' && <ShoppingPage />}
                {page === 'spoonacular' && <SpoonacularPage />}
            </div>
        </div>
    );
}

export default function App() {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
}