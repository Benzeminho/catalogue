import { useEffect, useState } from 'react';
import CharacterGrid from '../components/CharacterGrid/CharacterGrid';
import SearchForm from '../components/SearchForm/SearchForm';
import Pagination from '../components/Pagination/Pagination';
import { getCharacters } from '../services/api';

function CataloguePage() {
  const [characters, setCharacters] = useState([]);
  const [count, setCount] = useState(0);
  const [pages, setPages] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [name, setName] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    document.title = 'Catalogue – Catalogue Rick and Morty';
  }, []);

  useEffect(() => {
    let ignore = false;
    async function loadCharacters() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getCharacters({ page, name, status });
        if (!ignore) {
          setCharacters(data.characters);
          setCount(data.count);
          setPages(data.pages);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }
    loadCharacters();
    return () => { ignore = true; };
  }, [page, name, status]);

  function handleNameChange(value) {
    setName(value);
    setPage(1);
  }

  function handleStatusChange(value) {
    setStatus(value);
    setPage(1);
  }

  function handlePageChange(newPage) {
    setPage(newPage);
    window.scrollTo(0, 0);
  }

  const isReady = !isLoading && !error;

  return (
    <>
      <h1>Catalogue</h1>
      <SearchForm
        name={name}
        onNameChange={handleNameChange}
        status={status}
        onStatusChange={handleStatusChange}
      />
      {isReady && (
        <p className="count">
          {count.toLocaleString('fr-FR')} {count > 1 ? 'personnages' : 'personnage'}
        </p>
      )}
      <CharacterGrid characters={characters} isLoading={isLoading} error={error} />
      {isReady && pages > 1 && (
        <Pagination page={page} pages={pages} onPageChange={handlePageChange} />
      )}
    </>
  );
}

export default CataloguePage;
