import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import {
  createEvent,
  getEventById,
  updateEvent,
} from "../services/eventsService";
import EventForm from "../components/events/EventForm";
import Loader from "../components/common/Loader";
import AlertMessage from "../components/common/AlertMessage";

function EventFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [initialValues, setInitialValues] = useState(undefined);
  const [loadingData, setLoadingData] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEditMode) {
      setInitialValues(undefined);
      setLoadingData(false);
      return;
    }

    const fetchEvent = async () => {
      setLoadingData(true);
      setError("");
      try {
        const data = await getEventById(id);
        setInitialValues(data);
      } catch {
        setError("No se pudo cargar la información del evento.");
      } finally {
        setLoadingData(false);
      }
    };

    fetchEvent();
  }, [id, isEditMode]);

  const handleSubmit = async (formData) => {
    setSaving(true);
    setError("");
    try {
      if (isEditMode) {
        await updateEvent(id, formData);
        navigate("/", {
          state: { successMessage: `Evento "${formData.title}" actualizado correctamente.` },
        });
      } else {
        await createEvent(formData);
        navigate("/", {
          state: { successMessage: `Evento "${formData.title}" registrado correctamente.` },
        });
      }
    } catch {
      setError("Ocurrió un error al guardar el evento. Intenta nuevamente.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box maxWidth="md" sx={{ mx: "auto" }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1">
          {isEditMode ? "Actualizar Evento" : "Registrar Nuevo Evento"}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {isEditMode
            ? "Modifica los datos del evento académico seleccionado."
            : "Completa la información para publicar un nuevo evento universitario."}
        </Typography>
      </Box>

      <AlertMessage severity="error" message={error} onClose={() => setError("")} />

      {loadingData ? (
        <Loader message="Cargando datos del evento..." />
      ) : (
        (!isEditMode || initialValues) && (
          <EventForm
            initialValues={initialValues}
            onSubmit={handleSubmit}
            submitLabel={isEditMode ? "Actualizar Evento" : "Registrar Evento"}
            loading={saving}
          />
        )
      )}
    </Box>
  );
}

export default EventFormPage;
