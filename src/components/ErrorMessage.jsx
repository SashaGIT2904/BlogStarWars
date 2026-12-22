import PropTypes from "prop-types";
import { Alert, Button } from "react-bootstrap";

export default function ErrorMessage({ onRetry }) {
  return (
    <Alert variant="danger">
      <p>No se han podido cargar los datos. Puede que SWAPI no esté disponible.</p>
      <Button variant="outline-light" size="sm" onClick={onRetry}>
        Reintentar
      </Button>
    </Alert>
  );
}

ErrorMessage.propTypes = { onRetry: PropTypes.func.isRequired };
