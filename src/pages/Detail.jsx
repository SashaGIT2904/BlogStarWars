import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Button, Card, Col, ListGroup, Row } from "react-bootstrap";
import PropTypes from "prop-types";
import { ENTITY_TYPES, fetchEntityById, NotFoundError } from "../api/swapi";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Spinner";
import SafeImg from "../components/SafeImg";
import { useFavorite } from "../context/StoreContext";
import NotFound from "./NotFound";

const HIDDEN = new Set(["name", "url", "homeworld", "created", "edited"]);

function EntityDetail({ type, entity }) {
  const uid = String(entity.uid);
  const properties = entity.properties ?? {};
  const name = properties.name ?? "Sin nombre";
  const [isFavorite, toggleFavorite] = useFavorite({ uid, name, type });

  // Las listas de enlaces de SWAPI (películas, pilotos…) no aportan nada aquí.
  const rows = Object.entries(properties).filter(
    ([key, value]) => !HIDDEN.has(key) && !Array.isArray(value)
  );

  return (
    <Card className="overflow-hidden">
      <Row className="g-0">
        <Col md={5}>
          <SafeImg type={type} uid={uid} alt={name} className="detail-image" />
        </Col>
        <Col md={7}>
          <Card.Body>
            <Card.Title as="h1">{name}</Card.Title>
            <Card.Text>{entity.description}</Card.Text>
            <Button
              onClick={toggleFavorite}
              variant={isFavorite ? "warning" : "outline-warning"}
            >
              {isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"}
            </Button>
          </Card.Body>
          <ListGroup variant="flush">
            {rows.map(([key, value]) => (
              <ListGroup.Item key={key}>
                <strong>{key.replace(/_/g, " ")}:</strong> {String(value)}
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>
      </Row>
    </Card>
  );
}

EntityDetail.propTypes = {
  type: PropTypes.string.isRequired,
  entity: PropTypes.object.isRequired,
};

export default function Detail() {
  const { type, id } = useParams();
  const [entity, setEntity] = useState(null);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const isKnownType = ENTITY_TYPES.includes(type);

  useEffect(() => {
    if (!isKnownType) return;
    const controller = new AbortController();
    setEntity(null);
    setError(null);
    fetchEntityById(type, id, controller.signal)
      .then(setEntity)
      .catch((err) => {
        if (!controller.signal.aborted) setError(err);
      });
    return () => controller.abort();
  }, [type, id, isKnownType, attempt]);

  if (!isKnownType || error instanceof NotFoundError) return <NotFound />;
  if (error) return <ErrorMessage onRetry={() => setAttempt((n) => n + 1)} />;
  if (!entity) return <Loading />;
  return <EntityDetail type={type} entity={entity} />;
}
