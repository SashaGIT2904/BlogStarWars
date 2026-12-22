import PropTypes from "prop-types";
import { Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useFavorite } from "../context/StoreContext";
import SafeImg from "./SafeImg";

export default function EntityCard({ entity }) {
  const { uid, name, type } = entity;
  const [isFavorite, toggleFavorite] = useFavorite(entity);

  return (
    <Card className="entity-card">
      <SafeImg type={type} uid={uid} alt={name} className="card-img-top" />
      <Card.Body>
        <Card.Title as="h3" className="h5">{name}</Card.Title>
        <Button as={Link} to={`/details/${type}/${uid}`} variant="primary" size="sm">
          Ver detalle
        </Button>
        <Button
          onClick={toggleFavorite}
          variant={isFavorite ? "warning" : "outline-warning"}
          size="sm"
          className="ms-2"
          aria-pressed={isFavorite}
          aria-label={`Favorito: ${name}`}
        >
          {isFavorite ? "Guardado" : "Favorito"}
        </Button>
      </Card.Body>
    </Card>
  );
}

EntityCard.propTypes = {
  entity: PropTypes.shape({
    uid: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
  }).isRequired,
};
