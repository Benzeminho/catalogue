import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <>
      <h1>Page introuvable</h1>
      <p>Cette adresse ne correspond à aucune page.</p>
      <Link to="/">Retour à l'accueil</Link>
    </>
  );
}

export default NotFoundPage;
