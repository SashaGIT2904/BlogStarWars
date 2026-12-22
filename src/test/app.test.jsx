import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, expect, it, vi } from "vitest";
import App from "../App";
import { StoreProvider } from "../context/StoreContext";

const NAMES = { people: "Luke Skywalker", planets: "Tatooine", vehicles: "Sand Crawler" };

const json = (body, status = 200) =>
  Promise.resolve(new Response(JSON.stringify(body), { status }));

// Imita las respuestas de swapi.tech
function swapi(url) {
  const [type, id] = url.split("/api/")[1].split("/");
  if (!id) return json({ results: [{ uid: "1", name: NAMES[type] }] });
  if (id !== "1") return json({ message: "not found" }, 404);
  return json({
    result: { uid: "1", description: "A person", properties: { name: NAMES[type], films: [] } },
  });
}

const renderApp = (path = "/") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <StoreProvider>
        <App />
      </StoreProvider>
    </MemoryRouter>
  );

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn(swapi));
});

it("muestra las tres listas", async () => {
  renderApp();
  for (const name of Object.values(NAMES)) {
    expect(await screen.findByText(name)).toBeInTheDocument();
  }
});

it("conserva los favoritos al recargar", async () => {
  const user = userEvent.setup();
  const { unmount } = renderApp();
  await user.click(await screen.findByRole("button", { name: "Favorito: Tatooine" }));
  unmount();

  renderApp("/favorites");
  expect(screen.getByText("Tatooine")).toBeInTheDocument();
});

it("permite reintentar cuando falla la API", async () => {
  const user = userEvent.setup();
  fetch.mockImplementation(() => json({}, 500));
  renderApp("/details/people/1");
  const retry = await screen.findByRole("button", { name: "Reintentar" });

  fetch.mockImplementation(swapi);
  await user.click(retry);
  expect(await screen.findByRole("heading", { name: "Luke Skywalker" })).toBeInTheDocument();
});

it.each(["/details/people/999", "/details/droids/1", "/no-existe"])(
  "muestra 'No encontrado' en %s",
  async (path) => {
    renderApp(path);
    expect(await screen.findByText("No encontrado")).toBeInTheDocument();
  }
);
