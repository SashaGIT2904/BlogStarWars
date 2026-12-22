import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center py-5">
      <h1>No encontrado</h1>
      <p>Esta página no existe.</p>
      <Link to="/">Volver al inicio</Link>
    </div>
  );
}
