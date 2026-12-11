import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import Layout from "../../components/common/Layout";

describe("Navegación y estructura", () => {
  test("Navbar abre y permite cerrar el menú móvil", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    expect(
      screen.getByText("Eventos Académicos UC")
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /abrir menú de navegación/i })
    );
    expect(
      screen.getAllByRole("link", { name: /participantes/i }).length
    ).toBeGreaterThan(0);

    await user.click(screen.getAllByRole("link", { name: /eventos/i })[0]);
  });

  test("Layout renderiza navegación, contenido y pie de página", () => {
    render(
      <MemoryRouter>
        <Layout>
          <div>Contenido principal</div>
        </Layout>
      </MemoryRouter>
    );

    expect(screen.getByText("Contenido principal")).toBeInTheDocument();
    expect(
      screen.getByText(/plataforma de gestión de eventos universitarios/i)
    ).toBeInTheDocument();
  });
});
