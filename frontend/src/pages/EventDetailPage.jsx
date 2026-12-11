import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Box,
  Button,
  Chip,
  Divider,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditIcon from "@mui/icons-material/Edit";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PersonIcon from "@mui/icons-material/Person";
import GroupIcon from "@mui/icons-material/Group";
import { getEventById } from "../services/eventsService";
import { getAllParticipants } from "../services/participantsService";
import {
  createRegistration,
  deleteRegistration,
  getRegistrationsByEvent,
} from "../services/registrationsService";
import { CATEGORY_COLORS } from "../constants/eventCategories";
import Loader from "../components/common/Loader";
import AlertMessage from "../components/common/AlertMessage";
import ConfirmDialog from "../components/common/ConfirmDialog";
import EnrollParticipantForm from "../components/participants/EnrollParticipantForm";
import EnrolledParticipantsTable from "../components/participants/EnrolledParticipantsTable";

function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [registrationToRemove, setRegistrationToRemove] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [eventData, registrationsData, participantsData] = await Promise.all([
        getEventById(id),
        getRegistrationsByEvent(id),
        getAllParticipants(),
      ]);
      setEvent(eventData);
      setRegistrations(registrationsData);
      setParticipants(participantsData);
    } catch {
      setError("No se pudo cargar el detalle del evento o sus inscritos.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const enrolledParticipantIds = useMemo(
    () => new Set(registrations.map((r) => Number(r.participantId))),
    [registrations]
  );

  const handleEnroll = async (participantId) => {
    if (!event) return false;
    setError("");
    setSuccess("");

    if (registrations.length >= Number(event.capacity)) {
      setError("El evento ya alcanzó su capacidad máxima.");
      return false;
    }

    if (enrolledParticipantIds.has(Number(participantId))) {
      setError("Este participante ya está inscrito en el evento.");
      return false;
    }

    setEnrolling(true);
    try {
      await createRegistration({ eventId: event.id, participantId });
      const updatedRegistrations = await getRegistrationsByEvent(event.id);
      setRegistrations(updatedRegistrations);
      setSuccess("Participante inscrito correctamente en el evento.");
      return true;
    } catch {
      setError("No se pudo completar la inscripción.");
      return false;
    } finally {
      setEnrolling(false);
    }
  };

  const handleConfirmRemove = async () => {
    if (!registrationToRemove) return;
    setRemoving(true);
    setError("");
    try {
      await deleteRegistration(registrationToRemove.id);
      setRegistrations((prev) =>
        prev.filter((item) => item.id !== registrationToRemove.id)
      );
      setSuccess("Inscripción anulada correctamente.");
      setRegistrationToRemove(null);
    } catch {
      setError("No se pudo anular la inscripción.");
    } finally {
      setRemoving(false);
    }
  };

  if (loading) {
    return <Loader message="Cargando detalle del evento..." />;
  }

  if (!event) {
    return (
      <Box>
        <AlertMessage severity="error" message={error || "Evento no encontrado."} />
        <Button component={Link} to="/" startIcon={<ArrowBackIcon />}>
          Volver a Eventos
        </Button>
      </Box>
    );
  }

  const capacity = Number(event.capacity) || 1;
  const enrolledCount = registrations.length;
  const occupancyPercent = Math.min(100, Math.round((enrolledCount / capacity) * 100));
  const isFull = enrolledCount >= capacity;
  const chipColor = CATEGORY_COLORS[event.category] || "default";

  return (
    <Stack spacing={3}>
      <Box sx={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 1 }}>
        <Button component={Link} to="/" startIcon={<ArrowBackIcon />} color="inherit">
          Volver a Eventos
        </Button>
        <Button
          component={Link}
          to={`/events/${event.id}/edit`}
          variant="outlined"
          startIcon={<EditIcon />}
        >
          Editar Evento
        </Button>
      </Box>

      <AlertMessage severity="success" message={success} onClose={() => setSuccess("")} />
      <AlertMessage severity="error" message={error} onClose={() => setError("")} />

      <Paper sx={{ p: { xs: 2.5, sm: 4 }, borderRadius: 3 }}>
        <Box sx={{ mb: 1.5 }}>
          <Chip label={event.category} color={chipColor} size="small" sx={{ fontWeight: 600 }} />
        </Box>

        <Typography variant="h4" component="h1" gutterBottom>
          {event.title}
        </Typography>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          {event.description}
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
            gap: 1.5,
            mb: 3,
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <CalendarTodayIcon fontSize="small" color="primary" />
            <Typography variant="body2">
              <strong>Fecha:</strong> {event.date}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <AccessTimeIcon fontSize="small" color="primary" />
            <Typography variant="body2">
              <strong>Hora:</strong> {event.time}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <LocationOnIcon fontSize="small" color="primary" />
            <Typography variant="body2">
              <strong>Lugar:</strong> {event.location}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <PersonIcon fontSize="small" color="primary" />
            <Typography variant="body2">
              <strong>Ponente:</strong> {event.speaker}
            </Typography>
          </Stack>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Stack spacing={1}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" spacing={1} alignItems="center">
              <GroupIcon fontSize="small" color="action" />
              <Typography variant="body2" fontWeight={600}>
                Cupos ocupados: {enrolledCount} de {capacity} ({occupancyPercent}%)
              </Typography>
            </Stack>
            {isFull && <Chip label="Cupo completo" color="error" size="small" />}
          </Stack>
          <LinearProgress
            variant="determinate"
            value={occupancyPercent}
            color={isFull ? "error" : "secondary"}
            sx={{ height: 8, borderRadius: 4 }}
          />
        </Stack>
      </Paper>

      <EnrollParticipantForm
        participants={participants}
        enrolledParticipantIds={enrolledParticipantIds}
        isFull={isFull}
        loading={enrolling}
        onEnroll={handleEnroll}
      />

      <Box>
        <Typography variant="h5" gutterBottom>
          Participantes Inscritos ({enrolledCount})
        </Typography>
        <EnrolledParticipantsTable
          registrations={registrations}
          onRemove={setRegistrationToRemove}
        />
      </Box>

      <ConfirmDialog
        open={Boolean(registrationToRemove)}
        title="Anular inscripción"
        message={
          registrationToRemove
            ? `¿Deseas retirar a "${
                registrationToRemove.participant?.fullName || "este participante"
              }" de este evento?`
            : ""
        }
        confirmText="Anular"
        loading={removing}
        onConfirm={handleConfirmRemove}
        onCancel={() => setRegistrationToRemove(null)}
      />
    </Stack>
  );
}

export default EventDetailPage;
