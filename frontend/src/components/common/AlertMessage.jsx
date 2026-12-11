import { Alert } from "@mui/material";

function AlertMessage({ severity = "info", message, onClose }) {
  if (!message) return null;

  return (
    <Alert severity={severity} onClose={onClose} sx={{ mb: 2 }}>
      {message}
    </Alert>
  );
}

export default AlertMessage;
