import './Loader.css';

function Loader() {
  return (
    <div className="loader" role="status">
      <span className="spinner" aria-hidden="true"></span>
      Chargement des personnages…
    </div>
  );
}

export default Loader;
