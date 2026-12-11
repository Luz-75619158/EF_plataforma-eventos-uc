import api from "./api";

export const getAllParticipants = async ({ q = "" } = {}) => {
  const params = {};
  if (q.trim()) params.q = q.trim();

  const { data } = await api.get("/participants", { params });
  return data;
};

export const getParticipantById = async (id) => {
  const { data } = await api.get(`/participants/${id}`);
  return data;
};

export const createParticipant = async (participantData) => {
  const { data } = await api.post("/participants", participantData);
  return data;
};

export const deleteParticipant = async (id) => {
  await api.delete(`/participants/${id}`);
};
