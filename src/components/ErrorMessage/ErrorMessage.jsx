import './ErrorMessage.css';

function ErrorMessage({ title = 'Impossible de charger les personnages', message }) {
  return (
    <div className="error" role="alert">
      <strong>{title}</strong>
      <p>{message}</p>
    </div>
  );
}

export default ErrorMessage;
