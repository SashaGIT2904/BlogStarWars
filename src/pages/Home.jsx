import { useEffect, useState } from "react";
import { ENTITY_TYPES, fetchEntities } from "../api/swapi";
import EntityList from "../components/EntityList";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Spinner";

const TITLES = { people: "Personajes", planets: "Planetas", vehicles: "Vehículos" };

export default function Home() {
  const [lists, setLists] = useState(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setFailed(false);
    Promise.all(ENTITY_TYPES.map((type) => fetchEntities(type, controller.signal)))
      .then(setLists)
      .catch(() => {
        // Al salir de la página se cancela la petición: no es un error real.
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [attempt]);

  if (failed) return <ErrorMessage onRetry={() => setAttempt((n) => n + 1)} />;
  if (!lists) return <Loading />;

  return ENTITY_TYPES.map((type, i) => (
    <section key={type} className="mb-4">
      <h2 className="mb-3">{TITLES[type]}</h2>
      <EntityList items={lists[i]} />
    </section>
  ));
}
