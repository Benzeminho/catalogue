import './CharacterGrid.css';
import CharacterCard from '../CharacterCard/CharacterCard';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';

function CharacterGrid({ characters, isLoading, error }) {
  if (isLoading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  if (characters.length === 0) return <p className="empty">Aucun personnage trouvé.</p>;

  return (
    <section className="grid">
      {characters.map((character) => (
        <CharacterCard
          key={character.id}
          id={character.id}
          name={character.name}
          image={character.image}
          status={character.status}
          species={character.species}
        />
      ))}
    </section>
  );
}

export default CharacterGrid;
