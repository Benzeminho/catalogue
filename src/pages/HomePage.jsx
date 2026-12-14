import { Link } from 'react-router';

function HomePage() {
  return (
    <>
      <h1>Accueil</h1>
      <p>Les personnages de Rick and Morty.</p>
      <Link to="/catalogue">Voir le catalogue</Link>
    </>
  );
}

export default HomePage;
