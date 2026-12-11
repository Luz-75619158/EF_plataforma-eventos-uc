import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Button,
  MenuItem,
  Paper,
  Stack,
  TextField,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { EVENT_CATEGORIES } from "../../constants/eventCategories";

const DEFAULT_VALUES = {
  title: "",
  category: "Conferencia",
  date: "",
  time: "",
  location: "",
  speaker: "",
  capacity: 30,
  description: "",
};

function validateEventForm(values) {
  const errors = {};

  if (!values.title.trim() || values.title.trim().length < 3) {
    errors.title = "Ingresa un título de al menos 3 caracteres.";
  }
  if (!values.category) {
    errors.category = "Selecciona una categoría.";
  }
  if (!values.date) {
    errors.date = "Selecciona la fecha del evento.";
  }
  if (!values.time) {
    errors.time = "Indica la hora de inicio.";
  }
  if (!values.location.trim()) {
    errors.location = "Ingresa el lugar o enlace del evento.";
  }
  if (!values.speaker.trim()) {
    errors.speaker = "Ingresa el nombre del ponente o responsable.";
  }
  const capacityNum = Number(values.capacity);
  if (!capacityNum || capacityNum < 1) {
    errors.capacity = "La capacidad debe ser mayor a 0.";
  }
  if (!values.description.trim() || values.description.trim().length < 10) {
    errors.description = "Ingresa una descripción de al menos 10 caracteres.";
  }

  return errors;
}

function EventForm({
  initialValues = DEFAULT_VALUES,
  onSubmit,
  submitLabel = "Guardar Evento",
  loading = false,
}) {
  const [values, setValues] = useState({ ...DEFAULT_VALUES, ...initialValues });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setValues({ ...DEFAULT_VALUES, ...initialValues });
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateEventForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit({
      ...values,
      title: values.title.trim(),
      location: values.location.trim(),
      speaker: values.speaker.trim(),
      description: values.description.trim(),
      capacity: Number(values.capacity),
    });
  };

  return (
    <Paper sx={{ p: { xs: 2.5, sm: 4 }, borderRadius: 3 }}>
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Stack spacing={2.5}>
          <TextField
            label="Título del evento"
            name="title"
            value={values.title}
            onChange={handleChange}
            error={Boolean(errors.title)}
            helperText={errors.title}
            fullWidth
            required
          />

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2.5,
            }}
          >
            <TextField
              select
              label="Categoría"
              name="category"
              value={values.category}
              onChange={handleChange}
              error={Boolean(errors.category)}
              helperText={errors.category}
              fullWidth
              required
            >
              {EVENT_CATEGORIES.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="Capacidad (cupos)"
              name="capacity"
              type="number"
              inputProps={{ min: 1 }}
              value={values.capacity}
              onChange={handleChange}
              error={Boolean(errors.capacity)}
              helperText={errors.capacity}
              fullWidth
              required
            />
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2.5,
            }}
          >
            <TextField
              label="Fecha"
              name="date"
              type="date"
              value={values.date}
              onChange={handleChange}
              error={Boolean(errors.date)}
              helperText={errors.date}
              InputLabelProps={{ shrink: true }}
              fullWidth
              required
            />

            <TextField
              label="Hora"
              name="time"
              type="time"
              value={values.time}
              onChange={handleChange}
              error={Boolean(errors.time)}
              helperText={errors.time}
              InputLabelProps={{ shrink: true }}
              fullWidth
              required
            />
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2.5,
            }}
          >
            <TextField
              label="Ubicación / Modalidad"
              name="location"
              value={values.location}
              onChange={handleChange}
              error={Boolean(errors.location)}
              helperText={errors.location}
              fullWidth
              required
            />

            <TextField
              label="Ponente / Responsable"
              name="speaker"
              value={values.speaker}
              onChange={handleChange}
              error={Boolean(errors.speaker)}
              helperText={errors.speaker}
              fullWidth
              required
            />
          </Box>

          <TextField
            label="Descripción"
            name="description"
            value={values.description}
            onChange={handleChange}
            error={Boolean(errors.description)}
            helperText={errors.description}
            multiline
            rows={4}
            fullWidth
            required
          />

          <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ pt: 1 }}>
            <Button
              component={Link}
              to="/"
              color="inherit"
              startIcon={<ArrowBackIcon />}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              variant="contained"
              startIcon={<SaveIcon />}
              disabled={loading}
            >
              {loading ? "Guardando..." : submitLabel}
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Paper>
  );
}

export default EventForm;
