import './CharacterCard.css';
import { Link } from 'react-router';

function CharacterCard({ id, name, image, status, species }) {
  return (
    <article className="card">
      <img src={image} alt={name} className="card-img" width="300" height="300" loading="lazy" />
      <div className="card-body">
        <h2>
          <Link to={`/catalogue/${id}`} className="card-link">{name}</Link>
        </h2>
        <p className="card-meta">
          <span className={`status status-${status.toLowerCase()}`}>{status}</span>
          <span>{species}</span>
        </p>
      </div>
    </article>
  );
}

export default CharacterCard;
