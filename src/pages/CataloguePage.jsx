import { useEffect, useState } from 'react';
import CharacterGrid from '../components/CharacterGrid/CharacterGrid';
import { getCharacters } from '../services/api';

function CataloguePage() {
  const [characters, setCharacters] = useState([]);
  const [count, setCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    async function loadCharacters() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getCharacters();
        if (!ignore) {
          setCharacters(data.characters);
          setCount(data.count);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }
    loadCharacters();
    return () => { ignore = true; };
  }, []);

  return (
    <>
      <h1>Catalogue</h1>
      {!isLoading && !error && (
        <p className="count">{count.toLocaleString('fr-FR')} personnages</p>
      )}
      <CharacterGrid characters={characters} isLoading={isLoading} error={error} />
    </>
  );
}

export default CataloguePage;
