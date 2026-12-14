import { useEffect } from 'react';
import { Link } from 'react-router';

function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page introuvable – Catalogue Rick and Morty';
  }, []);

  return (
    <>
      <h1>Page introuvable</h1>
      <p>Cette adresse ne correspond à aucune page.</p>
      <Link to="/">Retour à l'accueil</Link>
    </>
  );
}

export default NotFoundPage;
