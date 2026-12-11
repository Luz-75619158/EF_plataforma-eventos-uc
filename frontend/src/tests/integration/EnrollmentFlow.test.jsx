import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import EventDetailPage from "../../pages/EventDetailPage";
import { getEventById } from "../../services/eventsService";
import { getAllParticipants } from "../../services/participantsService";
import {
  createRegistration,
  deleteRegistration,
  getRegistrationsByEvent,
} from "../../services/registrationsService";

jest.mock("../../services/eventsService");
jest.mock("../../services/participantsService");
jest.mock("../../services/registrationsService");

const mockEvent = {
  id: 1,
  title: "Taller de Testing",
  description: "Pruebas unitarias e integración.",
  category: "Taller",
  date: "2026-12-20",
  time: "15:00",
  location: "Laboratorio B-204",
  speaker: "Ing. Lucía Paredes",
  capacity: 2,
};

const mockParticipants = [
  {
    id: 1,
    fullName: "Ana María Torres Huamán",
    email: "72451890@continental.edu.pe",
    code: "72451890",
    role: "Estudiante",
  },
  {
    id: 2,
    fullName: "Jorge Luis Salazar Rojas",
    email: "jsalazar@continental.edu.pe",
    code: "41892034",
    role: "Docente",
  },
];

const initialRegistrations = [
  {
    id: 10,
    eventId: 1,
    participantId: 1,
    registeredAt: "2026-12-10",
    participant: mockParticipants[0],
  },
];

const updatedRegistrations = [
  ...initialRegistrations,
  {
    id: 11,
    eventId: 1,
    participantId: 2,
    registeredAt: "2026-12-11",
    participant: mockParticipants[1],
  },
];

function renderDetailPage() {
  return render(
    <MemoryRouter initialEntries={["/events/1"]}>
      <Routes>
        <Route path="/events/:id" element={<EventDetailPage />} />
      </Routes>
    </MemoryRouter>
  );
}

describe("Flujo de integración: Inscripción y Consulta de Inscritos", () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  test("muestra el evento, participantes inscritos y permite inscribir hasta llenar el cupo", async () => {
    const user = userEvent.setup();
    getEventById.mockResolvedValueOnce(mockEvent);
    getAllParticipants.mockResolvedValueOnce(mockParticipants);
    getRegistrationsByEvent
      .mockResolvedValueOnce(initialRegistrations)
      .mockResolvedValueOnce(updatedRegistrations);
    createRegistration.mockResolvedValueOnce({ id: 11 });

    renderDetailPage();

    expect(await screen.findByText("Taller de Testing")).toBeInTheDocument();
    expect(screen.getByText("Cupos ocupados: 1 de 2 (50%)")).toBeInTheDocument();
    expect(screen.getByText("Ana María Torres Huamán")).toBeInTheDocument();

    await user.click(screen.getByRole("combobox", { name: /participante/i }));
    await user.click(
      screen.getByRole("option", { name: /jorge luis salazar rojas/i })
    );
    await user.click(screen.getByRole("button", { name: /^inscribir$/i }));

    await waitFor(() => {
      expect(createRegistration).toHaveBeenCalledWith({
        eventId: 1,
        participantId: 2,
      });
    });

    expect(await screen.findByText("Jorge Luis Salazar Rojas")).toBeInTheDocument();
    expect(screen.getByText("Cupos ocupados: 2 de 2 (100%)")).toBeInTheDocument();
    expect(screen.getByText("Cupo completo")).toBeInTheDocument();
  });

  test("permite anular la inscripción de un participante tras confirmar", async () => {
    const user = userEvent.setup();
    getEventById.mockResolvedValueOnce(mockEvent);
    getAllParticipants.mockResolvedValueOnce(mockParticipants);
    getRegistrationsByEvent.mockResolvedValueOnce(initialRegistrations);
    deleteRegistration.mockResolvedValueOnce();

    renderDetailPage();

    await screen.findByText("Ana María Torres Huamán");

    await user.click(
      screen.getByRole("button", {
        name: /anular inscripción de ana maría torres huamán/i,
      })
    );

    const dialog = screen.getByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: /^anular$/i }));

    await waitFor(() => {
      expect(deleteRegistration).toHaveBeenCalledWith(10);
    });

    expect(
      await screen.findByText(/inscripción anulada correctamente/i)
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/aún no hay participantes inscritos/i)
    ).toBeInTheDocument();
  });
});
