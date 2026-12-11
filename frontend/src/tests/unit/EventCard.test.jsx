import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import EventCard from "../../components/events/EventCard";

const mockEvent = {
  id: 1,
  title: "Conferencia de React",
  description: "Arquitectura de componentes reutilizables.",
  category: "Conferencia",
  date: "2026-12-18",
  time: "10:00",
  location: "Auditorio Central",
  speaker: "Mg. Carlos Mendoza",
  capacity: 80,
};

describe("EventCard", () => {
  test("renderiza la información principal del evento y enlaces de acción", () => {
    render(
      <MemoryRouter>
        <EventCard event={mockEvent} onDelete={jest.fn()} />
      </MemoryRouter>
    );

    expect(screen.getByText("Conferencia de React")).toBeInTheDocument();
    expect(screen.getByText("Conferencia")).toBeInTheDocument();
    expect(screen.getByText("Auditorio Central")).toBeInTheDocument();
    expect(screen.getByText("Mg. Carlos Mendoza")).toBeInTheDocument();
    expect(screen.getByText("Capacidad: 80 cupos")).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /detalle \/ inscritos/i })
    ).toHaveAttribute("href", "/events/1");
    expect(
      screen.getByRole("link", { name: /editar conferencia de react/i })
    ).toHaveAttribute("href", "/events/1/edit");
  });

  test("invoca onDelete con el evento al hacer clic en Eliminar", async () => {
    const user = userEvent.setup();
    const handleDelete = jest.fn();

    render(
      <MemoryRouter>
        <EventCard event={mockEvent} onDelete={handleDelete} />
      </MemoryRouter>
    );

    await user.click(
      screen.getByRole("button", { name: /eliminar conferencia de react/i })
    );

    expect(handleDelete).toHaveBeenCalledTimes(1);
    expect(handleDelete).toHaveBeenCalledWith(mockEvent);
  });
});
