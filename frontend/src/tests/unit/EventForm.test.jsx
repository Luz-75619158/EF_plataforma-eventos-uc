import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import EventForm from "../../components/events/EventForm";

describe("EventForm", () => {
  test("muestra mensajes de validación cuando se envía vacío", async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn();

    render(
      <MemoryRouter>
        <EventForm onSubmit={handleSubmit} />
      </MemoryRouter>
    );

    await user.click(screen.getByRole("button", { name: /guardar evento/i }));

    expect(
      screen.getByText(/ingresa un título de al menos 3 caracteres/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/selecciona la fecha del evento/i)).toBeInTheDocument();
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  test("envía los datos formateados cuando el formulario es válido", async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn();

    render(
      <MemoryRouter>
        <EventForm onSubmit={handleSubmit} submitLabel="Registrar Evento" />
      </MemoryRouter>
    );

    await user.type(screen.getByLabelText(/título del evento/i), "Taller de Testing");
    fireEvent.change(screen.getByLabelText(/capacidad/i), {
      target: { value: "50" },
    });
    fireEvent.change(screen.getByLabelText(/fecha/i), {
      target: { value: "2026-12-25" },
    });
    fireEvent.change(screen.getByLabelText(/hora/i), {
      target: { value: "14:30" },
    });
    await user.type(screen.getByLabelText(/ubicación/i), "Laboratorio B-101");
    await user.type(screen.getByLabelText(/ponente/i), "Ing. Lucía Paredes");
    await user.type(
      screen.getByLabelText(/descripción/i),
      "Taller completo de pruebas unitarias e integración."
    );

    await user.click(screen.getByRole("button", { name: /registrar evento/i }));

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    expect(handleSubmit).toHaveBeenCalledWith({
      title: "Taller de Testing",
      category: "Conferencia",
      capacity: 50,
      date: "2026-12-25",
      time: "14:30",
      location: "Laboratorio B-101",
      speaker: "Ing. Lucía Paredes",
      description: "Taller completo de pruebas unitarias e integración.",
    });
  });
});
