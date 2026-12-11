import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ParticipantTable from "../../components/participants/ParticipantTable";

describe("ParticipantTable", () => {
  test("muestra el estado vacío", () => {
    render(<ParticipantTable participants={[]} onDelete={jest.fn()} />);

    expect(
      screen.getByText(/no hay participantes registrados/i)
    ).toBeInTheDocument();
  });

  test("muestra participantes y permite solicitar su eliminación", async () => {
    const user = userEvent.setup();
    const handleDelete = jest.fn();
    const participant = {
      id: 7,
      fullName: "Ana María Torres",
      email: "ana@continental.edu.pe",
      code: "72451890",
      role: "Docente",
    };

    render(
      <ParticipantTable
        participants={[participant]}
        onDelete={handleDelete}
      />
    );

    expect(screen.getByRole("table", { name: /tabla de participantes/i })).toBeInTheDocument();
    expect(screen.getByText("Ana María Torres")).toBeInTheDocument();
    expect(screen.getByText("ana@continental.edu.pe")).toBeInTheDocument();
    expect(screen.getByText("Docente")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /eliminar a ana maría torres/i })
    );
    expect(handleDelete).toHaveBeenCalledWith(participant);
  });
});
