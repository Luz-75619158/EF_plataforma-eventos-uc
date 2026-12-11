import { Link } from "react-router-dom";
import { Box, Button, Paper, Typography } from "@mui/material";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import AddIcon from "@mui/icons-material/Add";
import EventCard from "./EventCard";

function EventList({ events, onDelete }) {
  if (!events.length) {
    return (
      <Paper sx={{ p: 5, textAlign: "center", borderRadius: 3 }}>
        <EventBusyIcon color="disabled" sx={{ fontSize: 52, mb: 1 }} />
        <Typography variant="h6" gutterBottom>
          No se encontraron eventos
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
          Prueba cambiando los filtros de búsqueda o registra un nuevo evento académico.
        </Typography>
        <Button variant="contained" component={Link} to="/events/new" startIcon={<AddIcon />}>
          Registrar Evento
        </Button>
      </Paper>
    );
  }

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          md: "repeat(3, 1fr)",
        },
        gap: 3,
      }}
    >
      {events.map((event) => (
        <EventCard key={event.id} event={event} onDelete={onDelete} />
      ))}
    </Box>
  );
}

export default EventList;
