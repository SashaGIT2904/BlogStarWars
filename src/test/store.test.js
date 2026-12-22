import { describe, expect, it } from "vitest";
import { loadState, reducer, STORAGE_KEY } from "../context/StoreContext";

const luke = { uid: "1", name: "Luke Skywalker", type: "people" };
const tatooine = { uid: "1", name: "Tatooine", type: "planets" };

describe("reducer de favoritos", () => {
  it("no duplica un favorito", () => {
    const state = { favorites: [luke] };
    expect(reducer(state, { type: "ADD_FAV", payload: luke })).toBe(state);
  });

  it("distingue entidades con el mismo uid y distinto tipo", () => {
    const state = reducer({ favorites: [luke] }, { type: "ADD_FAV", payload: tatooine });
    expect(state.favorites).toEqual([luke, tatooine]);
    expect(
      reducer(state, { type: "REMOVE_FAV", payload: luke }).favorites
    ).toEqual([tatooine]);
  });
});

describe("loadState", () => {
  it("recupera los favoritos guardados", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([luke]));
    expect(loadState().favorites).toEqual([luke]);
  });

  it.each(["{roto", '"texto"', "[null, {}]"])("ignora datos inválidos: %s", (raw) => {
    localStorage.setItem(STORAGE_KEY, raw);
    expect(loadState().favorites).toEqual([]);
  });
});
