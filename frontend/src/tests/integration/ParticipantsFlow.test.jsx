import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import ParticipantsPage from "../../pages/ParticipantsPage";
import {
  createParticipant,
  deleteParticipant,
  getAllParticipants,
} from "../../services/participantsService";

jest.mock("../../services/participantsService");

const participant = {
  id: 1,
  fullName: "Ana María Torres",
  email: "ana@continental.edu.pe",
  code: "72451890",
  role: "Estudiante",
};

describe("Flujo de integración: Gestión de Participantes", () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  test("carga, busca y crea participantes", async () => {
    const user = userEvent.setup();
    getAllParticipants
      .mockResolvedValueOnce([participant])
      .mockResolvedValueOnce([participant])
      .mockResolvedValueOnce([]);
    createParticipant.mockResolvedValueOnce({
      id: 2,
      fullName: "Luis Pérez",
      email: "luis@continental.edu.pe",
      code: "41892034",
      role: "Estudiante",
    });

    render(
      <MemoryRouter>
        <ParticipantsPage />
      </MemoryRouter>
    );

    expect(await screen.findByText("Ana María Torres")).toBeInTheDocument();

    await user.type(
      screen.getByPlaceholderText(/buscar participante por nombre/i),
      "Luis"
    );
    await waitFor(() => {
      expect(getAllParticipants).toHaveBeenCalledWith({ q: "Luis" });
    });

    fireEvent.change(screen.getByLabelText(/nombre completo/i), {
      target: { value: "Luis Pérez" },
    });
    fireEvent.change(screen.getByLabelText(/correo electrónico/i), {
      target: { value: "Luis@continental.edu.pe" },
    });
    fireEvent.change(screen.getByLabelText(/código \/ dni/i), {
      target: { value: "41892034" },
    });
    await user.click(
      screen.getByRole("button", { name: /registrar participante/i })
    );

    expect(
      await screen.findByText(/participante "luis pérez" registrado correctamente/i)
    ).toBeInTheDocument();
  });

  test("rechaza duplicados y permite eliminar con confirmación", async () => {
    const user = userEvent.setup();
    getAllParticipants.mockResolvedValueOnce([participant]);
    deleteParticipant.mockResolvedValueOnce();

    render(
      <MemoryRouter>
        <ParticipantsPage />
      </MemoryRouter>
    );

    await screen.findByText("Ana María Torres");

    fireEvent.change(screen.getByLabelText(/nombre completo/i), {
      target: { value: "Otra Persona" },
    });
    fireEvent.change(screen.getByLabelText(/correo electrónico/i), {
      target: { value: "ANA@CONTINENTAL.EDU.PE" },
    });
    fireEvent.change(screen.getByLabelText(/código \/ dni/i), {
      target: { value: "99999999" },
    });
    await user.click(
      screen.getByRole("button", { name: /registrar participante/i })
    );

    expect(
      await screen.findByText(/ya existe un participante registrado/i)
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /eliminar a ana maría torres/i })
    );
    const dialog = screen.getByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: /^eliminar$/i }));

    await waitFor(() => {
      expect(deleteParticipant).toHaveBeenCalledWith(1);
    });
    expect(
      await screen.findByText(/participante "ana maría torres" eliminado correctamente/i)
    ).toBeInTheDocument();
  });

  test("muestra errores al cargar participantes", async () => {
    getAllParticipants.mockRejectedValueOnce(new Error("Network error"));

    render(
      <MemoryRouter>
        <ParticipantsPage />
      </MemoryRouter>
    );

    expect(
      await screen.findByText(/no se pudieron cargar los participantes/i)
    ).toBeInTheDocument();
  });
});
