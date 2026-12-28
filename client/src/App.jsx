import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import CreateRecipePage from './pages/CreateRecipePage.jsx';
import EditRecipePage from './pages/EditRecipePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import MyRecipesPage from './pages/MyRecipesPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import RecipePage from './pages/RecipePage.jsx';
import RecipesPage from './pages/RecipesPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<RecipesPage />} />
          <Route path="/recipes/:id" element={<RecipePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/recipes/new" element={<CreateRecipePage />} />
            <Route path="/recipes/:id/edit" element={<EditRecipePage />} />
            <Route path="/my-recipes" element={<MyRecipesPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  );
}
