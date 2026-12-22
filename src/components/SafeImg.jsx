// Imagen con alternativas: local -> repositorio de 4Geeks -> placeholder.
import { useState } from "react";
import PropTypes from "prop-types";

const LOCAL_IMAGES = import.meta.glob(
  "/src/assets/images/{people,planets,vehicles}/*.{jpg,png}",
  { eager: true, query: "?url", import: "default" }
);
const REMOTE =
  "https://raw.githubusercontent.com/breatheco-de/swapi-images/master/public/images";
const PLACEHOLDER = "/placeholder.svg";

function buildCandidates(type, uid) {
  return [
    LOCAL_IMAGES[`/src/assets/images/${type}/${uid}.jpg`],
    LOCAL_IMAGES[`/src/assets/images/${type}/${uid}.png`],
    `${REMOTE}/${type}/${uid}.jpg`,
    PLACEHOLDER,
  ].filter(Boolean);
}

function FallbackImg({ candidates, alt, ...imgProps }) {
  const [index, setIndex] = useState(0);
  return (
    <img
      src={candidates[index]}
      alt={alt}
      loading="lazy"
      onError={() => setIndex((i) => Math.min(i + 1, candidates.length - 1))}
      style={{ width: "100%", display: "block", objectFit: "cover" }}
      {...imgProps}
    />
  );
}

FallbackImg.propTypes = {
  candidates: PropTypes.arrayOf(PropTypes.string).isRequired,
  alt: PropTypes.string.isRequired,
};

export default function SafeImg({ type, uid, ...imgProps }) {
  // La key reinicia los intentos cuando cambia la entidad.
  return (
    <FallbackImg
      key={`${type}-${uid}`}
      candidates={buildCandidates(type, uid)}
      {...imgProps}
    />
  );
}

SafeImg.propTypes = {
  type: PropTypes.string.isRequired,
  uid: PropTypes.string.isRequired,
};
