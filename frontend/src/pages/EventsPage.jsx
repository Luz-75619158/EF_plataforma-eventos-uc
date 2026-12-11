import { useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Box, Button, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { deleteEvent, getAllEvents } from "../services/eventsService";
import { EVENT_CATEGORIES } from "../constants/eventCategories";
import SearchBar from "../components/common/SearchBar";
import Loader from "../components/common/Loader";
import AlertMessage from "../components/common/AlertMessage";
import ConfirmDialog from "../components/common/ConfirmDialog";
import EventList from "../components/events/EventList";

function EventsPage() {
  const location = useLocation();
  const [events, setEvents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("Todas");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(location.state?.successMessage || "");
  const [eventToDelete, setEventToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadEvents = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAllEvents({ q: searchTerm, category });
      setEvents(data);
    } catch {
      setError("No se pudieron cargar los eventos. Verifica que el backend esté activo.");
    } finally {
      setLoading(false);
    }
  }, [searchTerm, category]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadEvents();
    }, 250);
    return () => clearTimeout(timer);
  }, [loadEvents]);

  const handleConfirmDelete = async () => {
    if (!eventToDelete) return;
    setDeleting(true);
    setError("");
    try {
      await deleteEvent(eventToDelete.id);
      setEvents((prev) => prev.filter((item) => item.id !== eventToDelete.id));
      setSuccess(`El evento "${eventToDelete.title}" fue eliminado correctamente.`);
      setEventToDelete(null);
    } catch {
      setError("Ocurrió un error al intentar eliminar el evento.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "stretch", sm: "center" },
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4" component="h1">
            Eventos Académicos
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Explora, busca y gestiona conferencias, talleres y seminarios universitarios.
          </Typography>
        </Box>

        <Button
          variant="contained"
          component={Link}
          to="/events/new"
          startIcon={<AddIcon />}
        >
          Nuevo Evento
        </Button>
      </Box>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        placeholder="Buscar por título, ponente, lugar..."
        category={category}
        onCategoryChange={setCategory}
        categories={EVENT_CATEGORIES}
      />

      <AlertMessage severity="success" message={success} onClose={() => setSuccess("")} />
      <AlertMessage severity="error" message={error} onClose={() => setError("")} />

      {loading ? (
        <Loader message="Cargando eventos..." />
      ) : (
        <EventList events={events} onDelete={setEventToDelete} />
      )}

      <ConfirmDialog
        open={Boolean(eventToDelete)}
        title="Eliminar evento"
        message={
          eventToDelete
            ? `¿Deseas eliminar el evento "${eventToDelete.title}"? Esta acción no se puede deshacer.`
            : ""
        }
        confirmText="Eliminar"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setEventToDelete(null)}
      />
    </Box>
  );
}

export default EventsPage;
