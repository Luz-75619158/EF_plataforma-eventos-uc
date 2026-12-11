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
import DeleteIcon from "@mui/icons-material/Delete";

function ParticipantTable({ participants, onDelete }) {
  if (!participants.length) {
    return (
      <Paper sx={{ p: 4, textAlign: "center", borderRadius: 3 }}>
        <Typography variant="subtitle1" fontWeight={600}>
          No hay participantes registrados
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Registra un nuevo participante o ajusta tu búsqueda.
        </Typography>
      </Paper>
    );
  }

  return (
    <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
      <Table size="small" aria-label="Tabla de participantes">
        <TableHead>
          <TableRow sx={{ bgcolor: "grey.100" }}>
            <TableCell sx={{ fontWeight: 700 }}>Nombre completo</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Correo</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Código / DNI</TableCell>
            <TableCell sx={{ fontWeight: 700 }}>Rol</TableCell>
            <TableCell align="right" sx={{ fontWeight: 700 }}>
              Acciones
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {participants.map((participant) => (
            <TableRow key={participant.id} hover>
              <TableCell>{participant.fullName}</TableCell>
              <TableCell>{participant.email}</TableCell>
              <TableCell>{participant.code}</TableCell>
              <TableCell>
                <Chip
                  label={participant.role}
                  size="small"
                  color={participant.role === "Docente" ? "primary" : "secondary"}
                  variant="outlined"
                />
              </TableCell>
              <TableCell align="right">
                <Tooltip title="Eliminar participante">
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => onDelete(participant)}
                    aria-label={`Eliminar a ${participant.fullName}`}
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default ParticipantTable;
