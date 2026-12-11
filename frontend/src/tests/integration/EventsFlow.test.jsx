import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import EventsPage from "../../pages/EventsPage";
import { deleteEvent, getAllEvents } from "../../services/eventsService";

jest.mock("../../services/eventsService");

const sampleEvents = [
  {
    id: 1,
    title: "Conferencia de React",
    description: "Arquitectura de aplicaciones web.",
    category: "Conferencia",
    date: "2026-12-18",
    time: "10:00",
    location: "Auditorio Central",
    speaker: "Mg. Carlos Mendoza",
    capacity: 80,
  },
  {
    id: 2,
    title: "Taller de Jest",
    description: "Pruebas automatizadas en frontend.",
    category: "Taller",
    date: "2026-12-20",
    time: "15:00",
    location: "Laboratorio B-204",
    speaker: "Ing. Lucía Paredes",
    capacity: 35,
  },
];

describe("Flujo de integración: Gestión de Eventos", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("carga y muestra el listado de eventos desde el servicio", async () => {
    getAllEvents.mockResolvedValueOnce(sampleEvents);

    render(
      <MemoryRouter>
        <EventsPage />
      </MemoryRouter>
    );

    expect(await screen.findByText("Conferencia de React")).toBeInTheDocument();
    expect(screen.getByText("Taller de Jest")).toBeInTheDocument();
  });

  test("filtra eventos mediante el buscador", async () => {
    const user = userEvent.setup();
    getAllEvents
      .mockResolvedValueOnce(sampleEvents)
      .mockResolvedValueOnce([sampleEvents[0]]);

    render(
      <MemoryRouter>
        <EventsPage />
      </MemoryRouter>
    );

    await screen.findByText("Conferencia de React");

    const searchInput = screen.getByPlaceholderText(/buscar por título/i);
    await user.type(searchInput, "React");

    await waitFor(() => {
      expect(getAllEvents).toHaveBeenLastCalledWith({
        q: "React",
        category: "Todas",
      });
    });

    await waitFor(() => {
      expect(screen.queryByText("Taller de Jest")).not.toBeInTheDocument();
    });
    expect(screen.getByText("Conferencia de React")).toBeInTheDocument();
  });

  test("permite eliminar un evento tras confirmar en el diálogo", async () => {
    const user = userEvent.setup();
    getAllEvents.mockResolvedValueOnce(sampleEvents);
    deleteEvent.mockResolvedValueOnce();

    render(
      <MemoryRouter>
        <EventsPage />
      </MemoryRouter>
    );

    await screen.findByText("Conferencia de React");

    await user.click(
      screen.getByRole("button", { name: /eliminar conferencia de react/i })
    );

    const dialog = screen.getByRole("dialog");
    expect(
      within(dialog).getByText(/¿deseas eliminar el evento "conferencia de react"/i)
    ).toBeInTheDocument();

    await user.click(within(dialog).getByRole("button", { name: /^eliminar$/i }));

    await waitFor(() => {
      expect(deleteEvent).toHaveBeenCalledWith(1);
    });

    expect(screen.queryByText("Conferencia de React")).not.toBeInTheDocument();
    expect(
      screen.getByText(/fue eliminado correctamente/i)
    ).toBeInTheDocument();
  });

  test("muestra mensaje de error cuando falla la carga de eventos", async () => {
    getAllEvents.mockRejectedValueOnce(new Error("Network error"));

    render(
      <MemoryRouter>
        <EventsPage />
      </MemoryRouter>
    );

    expect(
      await screen.findByText(/no se pudieron cargar los eventos/i)
    ).toBeInTheDocument();
  });
});
