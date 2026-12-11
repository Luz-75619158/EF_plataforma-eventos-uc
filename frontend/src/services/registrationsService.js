import api from "./api";

export const getAllRegistrations = async () => {
  const { data } = await api.get("/registrations");
  return data;
};

export const getRegistrationsByEvent = async (eventId) => {
  const { data } = await api.get("/registrations", {
    params: {
      eventId: Number(eventId),
      _expand: "participant",
    },
  });
  return data;
};

export const getRegistrationsByParticipant = async (participantId) => {
  const { data } = await api.get("/registrations", {
    params: {
      participantId: Number(participantId),
      _expand: "event",
    },
  });
  return data;
};

export const createRegistration = async ({ eventId, participantId }) => {
  const payload = {
    eventId: Number(eventId),
    participantId: Number(participantId),
    registeredAt: new Date().toISOString().split("T")[0],
  };
  const { data } = await api.post("/registrations", payload);
  return data;
};

export const deleteRegistration = async (id) => {
  await api.delete(`/registrations/${id}`);
};
