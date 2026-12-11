import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Button,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import HowToRegIcon from "@mui/icons-material/HowToReg";

function EnrollParticipantForm({
  participants,
  enrolledParticipantIds,
  isFull = false,
  loading = false,
  onEnroll,
}) {
  const [selectedParticipantId, setSelectedParticipantId] = useState("");
  const [validationError, setValidationError] = useState("");

  const availableParticipants = participants.filter(
    (p) => !enrolledParticipantIds.has(Number(p.id))
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedParticipantId) {
      setValidationError("Selecciona un participante para inscribir.");
      return;
    }

    setValidationError("");
    const ok = await onEnroll(Number(selectedParticipantId));
    if (ok) {
      setSelectedParticipantId("");
    }
  };

  return (
    <Paper sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h6" gutterBottom>
        Inscribir Participante
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Selecciona un participante registrado para inscribirlo en este evento.
      </Typography>

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems="flex-start">
          <TextField
            select
            fullWidth
            size="small"
            label="Participante"
            value={selectedParticipantId}
            onChange={(e) => {
              setSelectedParticipantId(e.target.value);
              if (validationError) setValidationError("");
            }}
            error={Boolean(validationError)}
            helperText={
              validationError ||
              (isFull
                ? "El evento alcanzó su capacidad máxima."
                : availableParticipants.length === 0
                ? "Todos los participantes registrados ya están inscritos."
                : "")
            }
            disabled={loading || isFull || availableParticipants.length === 0}
          >
            {availableParticipants.map((participant) => (
              <MenuItem key={participant.id} value={participant.id}>
                {participant.fullName} — {participant.role} ({participant.code})
              </MenuItem>
            ))}
          </TextField>

          <Button
            type="submit"
            variant="contained"
            startIcon={<HowToRegIcon />}
            disabled={loading || isFull || availableParticipants.length === 0}
            sx={{ whiteSpace: "nowrap", minHeight: 40 }}
          >
            {loading ? "Inscribiendo..." : "Inscribir"}
          </Button>
        </Stack>
      </Box>

      <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1.5 }}>
        ¿El participante aún no está en la lista?{" "}
        <Link to="/participants">Regístralo en Gestión de Participantes</Link>.
      </Typography>
    </Paper>
  );
}

export default EnrollParticipantForm;
