import PropTypes from "prop-types";
import { Col, Row } from "react-bootstrap";
import EntityCard from "./EntityCard";

export default function EntityList({ items }) {
  return (
    <Row>
      {items.map((item) => (
        <Col key={`${item.type}-${item.uid}`} xs={12} sm={6} lg={3} className="mb-4">
          <EntityCard entity={item} />
        </Col>
      ))}
    </Row>
  );
}

EntityList.propTypes = { items: PropTypes.array.isRequired };
