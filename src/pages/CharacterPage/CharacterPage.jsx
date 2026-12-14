import './CharacterPage.css';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import Loader from '../../components/Loader/Loader';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import { getCharacter } from '../../services/api';

function CharacterPage() {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let title = 'Fiche personnage';
    if (character) title = character.name;
    if (error) title = 'Personnage introuvable';
    document.title = `${title} – Catalogue Rick and Morty`;
  }, [character, error]);

  useEffect(() => {
    let ignore = false;
    async function loadCharacter() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getCharacter(id);
        if (!ignore) setCharacter(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }
    loadCharacter();
    return () => { ignore = true; };
  }, [id]);

  return (
    <div className="character-page">
      <Link to="/catalogue" className="back">← Retour au catalogue</Link>
      {isLoading ? (
        <>
          <h1>Fiche personnage</h1>
          <Loader />
        </>
      ) : error ? (
        <>
          <h1>Fiche personnage</h1>
          <ErrorMessage title="Personnage introuvable" message={error} />
        </>
      ) : (
        <CharacterDetails character={character} />
      )}
    </div>
  );
}

function CharacterDetails({ character }) {
  return (
    <article className="card character-detail">
      <img src={character.image} alt={character.name} className="character-img" width="300" height="300" />
      <div className="card-body">
        <h1>{character.name}</h1>
        <span className={`status status-${character.status.toLowerCase()}`}>{character.status}</span>

        <dl className="facts">
          <dt>Espèce</dt>
          <dd>{character.species}</dd>

          {character.type && (
            <>
              <dt>Type</dt>
              <dd>{character.type}</dd>
            </>
          )}

          <dt>Genre</dt>
          <dd>{character.gender}</dd>

          <dt>Origine</dt>
          <dd>{character.origin}</dd>

          <dt>Dernier lieu connu</dt>
          <dd>{character.location}</dd>

          <dt>Épisodes</dt>
          <dd>{character.episodeCount}</dd>
        </dl>
      </div>
    </article>
  );
}

export default CharacterPage;
