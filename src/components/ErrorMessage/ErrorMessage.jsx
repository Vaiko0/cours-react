import './ErrorMessage.css'

function ErrorMessage({ message }) {
  return (
    <div className="error-message" role="alert">
      <strong>Erreur ! :D"</strong>
      <p>{message}</p>
    </div>
  )
}

export default ErrorMessage
