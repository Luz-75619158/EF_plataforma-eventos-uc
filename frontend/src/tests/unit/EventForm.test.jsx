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

    fireEvent.change(screen.getByLabelText(/título del evento/i), {
      target: { value: "Taller de Testing" },
    });
    fireEvent.change(screen.getByLabelText(/capacidad/i), {
      target: { value: "50" },
    });
    fireEvent.change(screen.getByLabelText(/fecha/i), {
      target: { value: "2026-12-25" },
    });
    fireEvent.change(screen.getByLabelText(/hora/i), {
      target: { value: "14:30" },
    });
    fireEvent.change(screen.getByLabelText(/ubicación/i), {
      target: { value: "Laboratorio B-101" },
    });
    fireEvent.change(screen.getByLabelText(/ponente/i), {
      target: { value: "Ing. Lucía Paredes" },
    });
    fireEvent.change(screen.getByLabelText(/descripción/i), {
      target: { value: "Taller completo de pruebas unitarias e integración." },
    });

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
