import api from "../../services/api";
import {
  createEvent,
  deleteEvent,
  getAllEvents,
  getEventById,
  updateEvent,
} from "../../services/eventsService";

jest.mock("../../services/api", () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
  },
}));

describe("eventsService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("getAllEvents consulta /events sin parámetros cuando no hay filtros", async () => {
    const mockEvents = [{ id: 1, title: "Taller React" }];
    api.get.mockResolvedValueOnce({ data: mockEvents });

    const result = await getAllEvents();

    expect(api.get).toHaveBeenCalledWith("/events", { params: {} });
    expect(result).toEqual(mockEvents);
  });

  test("getAllEvents envía parámetros limpios de búsqueda y categoría", async () => {
    api.get.mockResolvedValueOnce({ data: [] });

    await getAllEvents({ q: "  React  ", category: "Taller" });

    expect(api.get).toHaveBeenCalledWith("/events", {
      params: { q: "React", category: "Taller" },
    });
  });

  test("getAllEvents omite category cuando es 'Todas'", async () => {
    api.get.mockResolvedValueOnce({ data: [] });

    await getAllEvents({ q: "", category: "Todas" });

    expect(api.get).toHaveBeenCalledWith("/events", { params: {} });
  });

  test("getEventById obtiene un evento por su ID", async () => {
    const mockEvent = { id: 2, title: "Seminario UX" };
    api.get.mockResolvedValueOnce({ data: mockEvent });

    const result = await getEventById(2);

    expect(api.get).toHaveBeenCalledWith("/events/2");
    expect(result).toEqual(mockEvent);
  });

  test("createEvent convierte capacity a número antes de enviar POST", async () => {
    const input = { title: "Nuevo Taller", capacity: "45" };
    api.post.mockResolvedValueOnce({ data: { id: 10, ...input, capacity: 45 } });

    const result = await createEvent(input);

    expect(api.post).toHaveBeenCalledWith("/events", {
      title: "Nuevo Taller",
      capacity: 45,
    });
    expect(result.capacity).toBe(45);
  });

  test("updateEvent envía PUT con capacity numérico", async () => {
    const input = { title: "Editado", capacity: "60" };
    api.put.mockResolvedValueOnce({ data: { id: 1, ...input, capacity: 60 } });

    await updateEvent(1, input);

    expect(api.put).toHaveBeenCalledWith("/events/1", {
      title: "Editado",
      capacity: 60,
    });
  });

  test("deleteEvent envía DELETE al endpoint correspondiente", async () => {
    api.delete.mockResolvedValueOnce({});

    await deleteEvent(3);

    expect(api.delete).toHaveBeenCalledWith("/events/3");
  });
});
