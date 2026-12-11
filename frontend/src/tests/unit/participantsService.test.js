import api from "../../services/api";
import {
  createParticipant,
  deleteParticipant,
  getAllParticipants,
  getParticipantById,
} from "../../services/participantsService";

jest.mock("../../services/api", () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
    delete: jest.fn(),
  },
}));

describe("participantsService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("getAllParticipants limpia el término de búsqueda", async () => {
    api.get.mockResolvedValueOnce({ data: [{ id: 1 }] });

    const result = await getAllParticipants({ q: "  Ana  " });

    expect(api.get).toHaveBeenCalledWith("/participants", {
      params: { q: "Ana" },
    });
    expect(result).toEqual([{ id: 1 }]);
  });

  test("getAllParticipants omite una búsqueda vacía", async () => {
    api.get.mockResolvedValueOnce({ data: [] });

    await getAllParticipants();

    expect(api.get).toHaveBeenCalledWith("/participants", { params: {} });
  });

  test("getParticipantById consulta el participante indicado", async () => {
    api.get.mockResolvedValueOnce({ data: { id: 4 } });

    await getParticipantById(4);

    expect(api.get).toHaveBeenCalledWith("/participants/4");
  });

  test("createParticipant y deleteParticipant usan los endpoints correspondientes", async () => {
    const participant = { fullName: "Ana Torres", code: "72451890" };
    api.post.mockResolvedValueOnce({ data: { id: 9, ...participant } });
    api.delete.mockResolvedValueOnce({});

    const created = await createParticipant(participant);
    await deleteParticipant(9);

    expect(api.post).toHaveBeenCalledWith("/participants", participant);
    expect(created.id).toBe(9);
    expect(api.delete).toHaveBeenCalledWith("/participants/9");
  });
});
