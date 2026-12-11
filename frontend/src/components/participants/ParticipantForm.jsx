import { useState } from "react";
import {
  Box,
  Button,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

const INITIAL_VALUES = {
  fullName: "",
  email: "",
  code: "",
  role: "Estudiante",
};

const ROLES = ["Estudiante", "Docente"];

function validateParticipant(values) {
  const errors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!values.fullName.trim() || values.fullName.trim().length < 3) {
    errors.fullName = "Ingresa el nombre completo (mínimo 3 caracteres).";
  }
  if (!emailRegex.test(values.email.trim())) {
    errors.email = "Ingresa un correo electrónico válido.";
  }
  if (!values.code.trim() || values.code.trim().length < 6) {
    errors.code = "Ingresa un código o DNI válido (mínimo 6 caracteres).";
  }
  if (!values.role) {
    errors.role = "Selecciona un rol.";
  }

  return errors;
}

function ParticipantForm({ onSubmit, loading = false }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateParticipant(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const ok = await onSubmit({
      fullName: values.fullName.trim(),
      email: values.email.trim().toLowerCase(),
      code: values.code.trim(),
      role: values.role,
    });

    if (ok) {
      setValues(INITIAL_VALUES);
      setErrors({});
    }
  };

  return (
    <Paper sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h6" gutterBottom>
        Registrar Participante
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
        Registra estudiantes o docentes para poder inscribirlos en los eventos.
      </Typography>

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Stack spacing={2}>
          <TextField
            label="Nombre completo"
            name="fullName"
            value={values.fullName}
            onChange={handleChange}
            error={Boolean(errors.fullName)}
            helperText={errors.fullName}
            size="small"
            fullWidth
            required
          />

          <TextField
            label="Correo electrónico"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            error={Boolean(errors.email)}
            helperText={errors.email}
            size="small"
            fullWidth
            required
          />

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2,
            }}
          >
            <TextField
              label="Código / DNI"
              name="code"
              value={values.code}
              onChange={handleChange}
              error={Boolean(errors.code)}
              helperText={errors.code}
              size="small"
              fullWidth
              required
            />

            <TextField
              select
              label="Rol"
              name="role"
              value={values.role}
              onChange={handleChange}
              error={Boolean(errors.role)}
              helperText={errors.role}
              size="small"
              fullWidth
              required
            >
              {ROLES.map((role) => (
                <MenuItem key={role} value={role}>
                  {role}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "flex-end", pt: 0.5 }}>
            <Button
              type="submit"
              variant="contained"
              startIcon={<PersonAddIcon />}
              disabled={loading}
            >
              {loading ? "Registrando..." : "Registrar Participante"}
            </Button>
          </Box>
        </Stack>
      </Box>
    </Paper>
  );
}

export default ParticipantForm;
