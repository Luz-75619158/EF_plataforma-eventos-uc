import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ParticipantForm from "../../components/participants/ParticipantForm";

describe("ParticipantForm", () => {
  test("valida correo y campos obligatorios antes de enviar", async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn();

    render(<ParticipantForm onSubmit={handleSubmit} />);

    await user.type(screen.getByLabelText(/correo electrónico/i), "correo-invalido");
    await user.click(
      screen.getByRole("button", { name: /registrar participante/i })
    );

    expect(
      screen.getByText(/ingresa el nombre completo/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/ingresa un correo electrónico válido/i)
    ).toBeInTheDocument();
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  test("envía participante válido y limpia el formulario al completarse", async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn().mockResolvedValue(true);

    render(<ParticipantForm onSubmit={handleSubmit} />);

    await user.type(screen.getByLabelText(/nombre completo/i), "Ana Torres");
    await user.type(
      screen.getByLabelText(/correo electrónico/i),
      "72451890@continental.edu.pe"
    );
    await user.type(screen.getByLabelText(/código \/ dni/i), "72451890");

    await user.click(
      screen.getByRole("button", { name: /registrar participante/i })
    );

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith({
        fullName: "Ana Torres",
        email: "72451890@continental.edu.pe",
        code: "72451890",
        role: "Estudiante",
      });
    });

    await waitFor(() => {
      expect(screen.getByLabelText(/nombre completo/i)).toHaveValue("");
    });
  });
});
