import api from "../../services/api";
import {
  createRegistration,
  deleteRegistration,
  getAllRegistrations,
  getRegistrationsByEvent,
  getRegistrationsByParticipant,
} from "../../services/registrationsService";

jest.mock("../../services/api", () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
    delete: jest.fn(),
  },
}));

describe("registrationsService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("obtiene todas las inscripciones", async () => {
    api.get.mockResolvedValueOnce({ data: [{ id: 1 }] });

    await getAllRegistrations();

    expect(api.get).toHaveBeenCalledWith("/registrations");
  });

  test("consulta inscripciones por evento con participante expandido", async () => {
    api.get.mockResolvedValueOnce({ data: [] });

    await getRegistrationsByEvent("3");

    expect(api.get).toHaveBeenCalledWith("/registrations", {
      params: { eventId: 3, _expand: "participant" },
    });
  });

  test("consulta inscripciones por participante con evento expandido", async () => {
    api.get.mockResolvedValueOnce({ data: [] });

    await getRegistrationsByParticipant("5");

    expect(api.get).toHaveBeenCalledWith("/registrations", {
      params: { participantId: 5, _expand: "event" },
    });
  });

  test("crea y elimina una inscripción", async () => {
    api.post.mockResolvedValueOnce({ data: { id: 12 } });
    api.delete.mockResolvedValueOnce({});

    const created = await createRegistration({
      eventId: "2",
      participantId: "8",
    });
    await deleteRegistration(12);

    expect(api.post).toHaveBeenCalledWith(
      "/registrations",
      expect.objectContaining({
        eventId: 2,
        participantId: 8,
        registeredAt: expect.any(String),
      })
    );
    expect(created).toEqual({ id: 12 });
    expect(api.delete).toHaveBeenCalledWith("/registrations/12");
  });
});
