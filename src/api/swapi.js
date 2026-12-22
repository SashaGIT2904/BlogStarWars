// Capa de acceso a SWAPI (https://www.swapi.tech).
// La UI solo conoce estas funciones, nunca la forma original de la respuesta.

const API = "https://www.swapi.tech/api";

export const ENTITY_TYPES = ["people", "planets", "vehicles"];

export class NotFoundError extends Error {}

async function getJson(path, signal) {
  const res = await fetch(`${API}/${path}`, { signal });
  if (res.status === 404) throw new NotFoundError(`No existe ${path}`);
  if (!res.ok) throw new Error(`Error ${res.status} al cargar ${path}`);
  return res.json();
}

/** Lista de entidades normalizada a [{ uid, name, type }]. */
export async function fetchEntities(type, signal) {
  const data = await getJson(type, signal);
  return (data.results || []).map((it) => ({
    uid: String(it.uid),
    name: it.name,
    type, // necesario para las rutas y los favoritos
  }));
}

/** Detalle de una entidad: { uid, properties, description }. */
export async function fetchEntityById(type, id, signal) {
  const data = await getJson(`${type}/${encodeURIComponent(id)}`, signal);
  if (!data.result) throw new NotFoundError(`No existe ${type}/${id}`);
  return data.result;
}
