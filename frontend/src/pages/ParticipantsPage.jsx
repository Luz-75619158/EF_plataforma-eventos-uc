import { useCallback, useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import {
  createParticipant,
  deleteParticipant,
  getAllParticipants,
} from "../services/participantsService";
import SearchBar from "../components/common/SearchBar";
import Loader from "../components/common/Loader";
import AlertMessage from "../components/common/AlertMessage";
import ConfirmDialog from "../components/common/ConfirmDialog";
import ParticipantForm from "../components/participants/ParticipantForm";
import ParticipantTable from "../components/participants/ParticipantTable";

function ParticipantsPage() {
  const [participants, setParticipants] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [participantToDelete, setParticipantToDelete] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadParticipants = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAllParticipants({ q: searchTerm });
      setParticipants(data);
    } catch {
      setError("No se pudieron cargar los participantes.");
    } finally {
      setLoading(false);
    }
  }, [searchTerm]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadParticipants();
    }, 250);
    return () => clearTimeout(timer);
  }, [loadParticipants]);

  const handleCreateParticipant = async (newParticipant) => {
    setError("");
    setSuccess("");

    const duplicate = participants.some(
      (p) =>
        p.email.toLowerCase() === newParticipant.email.toLowerCase() ||
        p.code === newParticipant.code
    );
    if (duplicate) {
      setError("Ya existe un participante registrado con ese correo o código/DNI.");
      return false;
    }

    setSaving(true);
    try {
      const created = await createParticipant(newParticipant);
      setParticipants((prev) => [created, ...prev]);
      setSuccess(`Participante "${created.fullName}" registrado correctamente.`);
      return true;
    } catch {
      setError("Ocurrió un error al registrar al participante.");
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!participantToDelete) return;
    setDeleting(true);
    setError("");
    try {
      await deleteParticipant(participantToDelete.id);
      setParticipants((prev) =>
        prev.filter((item) => item.id !== participantToDelete.id)
      );
      setSuccess(
        `Participante "${participantToDelete.fullName}" eliminado correctamente.`
      );
      setParticipantToDelete(null);
    } catch {
      setError("No se pudo eliminar al participante.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1">
          Gestión de Participantes
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Registra estudiantes y docentes y consulta el padrón de participantes.
        </Typography>
      </Box>

      <AlertMessage severity="success" message={success} onClose={() => setSuccess("")} />
      <AlertMessage severity="error" message={error} onClose={() => setError("")} />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "5fr 7fr" },
          gap: 3,
          alignItems: "start",
        }}
      >
        <ParticipantForm onSubmit={handleCreateParticipant} loading={saving} />

        <Box>
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            placeholder="Buscar participante por nombre, correo o código..."
          />

          {loading ? (
            <Loader message="Cargando participantes..." />
          ) : (
            <ParticipantTable
              participants={participants}
              onDelete={setParticipantToDelete}
            />
          )}
        </Box>
      </Box>

      <ConfirmDialog
        open={Boolean(participantToDelete)}
        title="Eliminar participante"
        message={
          participantToDelete
            ? `¿Deseas eliminar a "${participantToDelete.fullName}" del padrón?`
            : ""
        }
        confirmText="Eliminar"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setParticipantToDelete(null)}
      />
    </Box>
  );
}

export default ParticipantsPage;
