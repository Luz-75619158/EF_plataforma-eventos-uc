import api from "./api";

export const getAllEvents = async ({ q = "", category = "" } = {}) => {
  const params = {};
  if (q.trim()) params.q = q.trim();
  if (category && category !== "Todas") params.category = category;

  const { data } = await api.get("/events", { params });
  return data;
};

export const getEventById = async (id) => {
  const { data } = await api.get(`/events/${id}`);
  return data;
};

export const createEvent = async (eventData) => {
  const payload = {
    ...eventData,
    capacity: Number(eventData.capacity),
  };
  const { data } = await api.post("/events", payload);
  return data;
};

export const updateEvent = async (id, eventData) => {
  const payload = {
    ...eventData,
    capacity: Number(eventData.capacity),
  };
  const { data } = await api.put(`/events/${id}`, payload);
  return data;
};

export const deleteEvent = async (id) => {
  await api.delete(`/events/${id}`);
};
