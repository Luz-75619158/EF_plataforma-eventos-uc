import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import EventFormPage from "../../pages/EventFormPage";
import {
  createEvent,
  getEventById,
  updateEvent,
} from "../../services/eventsService";

jest.mock("../../services/eventsService");

const existingEvent = {
  id: 4,
  title: "Seminario de IA",
  category: "Seminario",
  capacity: 40,
  date: "2026-12-22",
  time: "11:00",
  location: "Auditorio Norte",
  speaker: "Dra. Elena Rivas",
  description: "Aplicaciones responsables de inteligencia artificial.",
};

function renderEventRoute(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/events/new" element={<EventFormPage />} />
        <Route path="/events/:id/edit" element={<EventFormPage />} />
        <Route path="/" element={<div>Inicio confirmado</div>} />
      </Routes>
    </MemoryRouter>
  );
}

describe("Flujo de integración: formulario de eventos", () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  test("registra un evento nuevo y navega al listado", async () => {
    const user = userEvent.setup();
    createEvent.mockResolvedValueOnce({ id: 5 });

    renderEventRoute("/events/new");

    fireEvent.change(screen.getByLabelText(/título del evento/i), {
      target: { value: "Taller de Accesibilidad" },
    });
    fireEvent.change(screen.getByLabelText(/capacidad/i), {
      target: { value: "30" },
    });
    fireEvent.change(screen.getByLabelText(/^fecha/i), {
      target: { value: "2026-12-23" },
    });
    fireEvent.change(screen.getByLabelText(/^hora/i), {
      target: { value: "09:30" },
    });
    fireEvent.change(screen.getByLabelText(/ubicación/i), {
      target: { value: "Laboratorio C" },
    });
    fireEvent.change(screen.getByLabelText(/ponente/i), {
      target: { value: "Ing. Marta León" },
    });
    fireEvent.change(screen.getByLabelText(/descripción/i), {
      target: { value: "Diseño inclusivo de interfaces." },
    });

    await user.click(screen.getByRole("button", { name: /registrar evento/i }));

    await waitFor(() => {
      expect(createEvent).toHaveBeenCalledTimes(1);
    });
    expect(
      await screen.findByText("Inicio confirmado")
    ).toBeInTheDocument();
  });

  test("carga y actualiza un evento existente", async () => {
    const user = userEvent.setup();
    getEventById.mockResolvedValueOnce(existingEvent);
    updateEvent.mockResolvedValueOnce(existingEvent);

    renderEventRoute("/events/4/edit");

    expect(await screen.findByDisplayValue("Seminario de IA")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/título del evento/i), {
      target: { value: "Seminario de IA Avanzada" },
    });

    await user.click(screen.getByRole("button", { name: /actualizar evento/i }));

    await waitFor(() => {
      expect(updateEvent).toHaveBeenCalledWith(
        "4",
        expect.objectContaining({ title: "Seminario de IA Avanzada" })
      );
    });
  });

  test("muestra el error al cargar un evento", async () => {
    getEventById.mockRejectedValueOnce(new Error("Network error"));

    renderEventRoute("/events/4/edit");

    expect(
      await screen.findByText(/no se pudo cargar la información del evento/i)
    ).toBeInTheDocument();
  });

  test("muestra el error al guardar un evento", async () => {
    const user = userEvent.setup();
    createEvent.mockRejectedValueOnce(new Error("Save error"));

    renderEventRoute("/events/new");

    fireEvent.change(screen.getByLabelText(/título del evento/i), {
      target: { value: "Taller fallido" },
    });
    fireEvent.change(screen.getByLabelText(/capacidad/i), {
      target: { value: "20" },
    });
    fireEvent.change(screen.getByLabelText(/^fecha/i), {
      target: { value: "2026-12-24" },
    });
    fireEvent.change(screen.getByLabelText(/^hora/i), {
      target: { value: "10:00" },
    });
    fireEvent.change(screen.getByLabelText(/ubicación/i), {
      target: { value: "Laboratorio" },
    });
    fireEvent.change(screen.getByLabelText(/ponente/i), {
      target: { value: "Docente invitado" },
    });
    fireEvent.change(screen.getByLabelText(/descripción/i), {
      target: { value: "Contenido de prueba." },
    });

    await user.click(screen.getByRole("button", { name: /registrar evento/i }));

    expect(
      await screen.findByText(/ocurrió un error al guardar el evento/i)
    ).toBeInTheDocument();
  });
});
