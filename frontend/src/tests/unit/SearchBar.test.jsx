import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SearchBar from "../../components/common/SearchBar";

describe("SearchBar", () => {
  test("notifica cambios en el campo de búsqueda y permite limpiarlo", async () => {
    const user = userEvent.setup();
    const handleSearchChange = jest.fn();

    const { rerender } = render(
      <SearchBar
        searchTerm=""
        onSearchChange={handleSearchChange}
        placeholder="Buscar eventos..."
      />
    );

    const input = screen.getByPlaceholderText("Buscar eventos...");
    await user.type(input, "React");

    expect(handleSearchChange).toHaveBeenCalledTimes(5);

    rerender(
      <SearchBar
        searchTerm="React"
        onSearchChange={handleSearchChange}
        placeholder="Buscar eventos..."
      />
    );

    await user.click(screen.getByRole("button", { name: /limpiar búsqueda/i }));
    expect(handleSearchChange).toHaveBeenLastCalledWith("");
  });

  test("permite seleccionar una categoría", async () => {
    const user = userEvent.setup();
    const handleCategoryChange = jest.fn();

    render(
      <SearchBar
        searchTerm=""
        onSearchChange={jest.fn()}
        category="Todas"
        onCategoryChange={handleCategoryChange}
        categories={["Conferencia", "Taller"]}
      />
    );

    await user.click(screen.getByLabelText(/categoría/i));
    await user.click(screen.getByRole("option", { name: "Taller" }));

    expect(handleCategoryChange).toHaveBeenCalledWith("Taller");
  });
});
