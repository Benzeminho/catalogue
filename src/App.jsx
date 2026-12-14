import { Routes, Route } from 'react-router';
import Navbar from './components/Navbar/Navbar';
import HomePage from './pages/HomePage';
import CataloguePage from './pages/CataloguePage';
import CharacterPage from './pages/CharacterPage/CharacterPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <>
      <a href="#contenu" className="skip-link">Aller au contenu</a>
      <Navbar />
      <main id="contenu" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalogue">
            <Route index element={<CataloguePage />} />
            <Route path=":id" element={<CharacterPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
