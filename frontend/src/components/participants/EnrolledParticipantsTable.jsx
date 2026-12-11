import {
  Chip,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";

function EnrolledParticipantsTable({ registrations, onRemove }) {
  if (!registrations.length) {
    return (
      <Paper sx={{ p: 4, textAlign: "center", borderRadius: 3 }}>
        <Typography variant="subtitle1" fontWeight={600}>
          Aún no hay participantes inscritos
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Utiliza el formulario superior para inscribir al primer participante en este evento.
        </Typography>
      </Paper>
    );
  }

  return (
    <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
      <Table size="small" aria-label="Tabla de participantes inscritos">
        <TableHead>
          <TableRow sx={{ bgcolor: "grey.100" }}>
            <TableCell sx={{ fontWeight: 700 }}>#</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Participante</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Correo</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Código / DNI</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Rol</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Fecha inscripción</TableCell>
            <TableCell align="right" sx={{ fontWeight: 700 }}>
              Acción
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {registrations.map((reg, index) => {
            const participant = reg.participant;
            return (
              <TableRow key={reg.id} hover>
                <TableCell>{index + 1}</TableCell>
                <TableCell>
                  {participant ? participant.fullName : `Participante #${reg.participantId}`}
                </TableCell>
                <TableCell>{participant?.email || "—"}</TableCell>
                <TableCell>{participant?.code || "—"}</TableCell>
                <TableCell>
                  {participant?.role ? (
                    <Chip
                      label={participant.role}
                      size="small"
                      color={participant.role === "Docente" ? "primary" : "secondary"}
                      variant="outlined"
                    />
                  ) : (
                    "—"
                  )}
                </TableCell>
                <TableCell>{reg.registeredAt}</TableCell>
                <TableCell align="right">
                  <Tooltip title="Anular inscripción">
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => onRemove(reg)}
                      aria-label={`Anular inscripción de ${
                        participant?.fullName || reg.participantId
                      }`}
                    >
                      <PersonRemoveIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default EnrolledParticipantsTable;
