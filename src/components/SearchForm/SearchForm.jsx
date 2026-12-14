import './SearchForm.css';

function SearchForm({ name, onNameChange, status, onStatusChange }) {
  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <form className="search-form" role="search" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="search-name">Nom du personnage</label>
        <input
          id="search-name"
          type="search"
          placeholder="Ex. : Rick"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="search-status">Statut</label>
        <select
          id="search-status"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <option value="">Tous</option>
          <option value="alive">Alive</option>
          <option value="dead">Dead</option>
          <option value="unknown">unknown</option>
        </select>
      </div>
    </form>
  );
}

export default SearchForm;
